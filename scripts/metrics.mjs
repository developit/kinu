// Measures the 1.0 metrics in ROADMAP-1.0.md and prints them as JSON.
// With `--check`, fails if one is worse than its limit.
// Sizes and accessibility are measured on the built package (`dist`), the way
// an app gets it, so run `pnpm build` first. Set CHROMIUM_PATH to use a
// Chromium that Playwright didn't install.
import {mkdir, mkdtemp, readFile, readdir, rm, symlink, writeFile} from 'node:fs/promises';
import {createRequire} from 'node:module';
import {tmpdir} from 'node:os';
import {join, resolve} from 'node:path';
import {gzipSync} from 'node:zlib';
import {chromium} from '@playwright/test';
import {build, transformWithEsbuild} from 'vite';

// `--check` fails above these. Lower them when a change improves one. To raise
// one, say in the pull request what the extra bytes buy.
const limits = {jsButton: 260, jsAll: 5993, a11yFailures: 0};

const root = resolve(import.meta.dirname, '..');
const read = (path) => readFile(join(root, path), 'utf8');
const gzip = (code) => gzipSync(code, {level: 9}).byteLength;

/** Bundles an entry and returns its minified JS and CSS as text. */
async function bundle(entry, options = {}) {
  const {rollupOptions, ...config} = options;
  const [{output}] = await build({
    configFile: false,
    logLevel: 'error',
    ...config,
    build: {
      write: false,
      minify: 'esbuild',
      target: 'es2022',
      lib: {entry, formats: ['es'], fileName: 'bundle'},
      rollupOptions,
    },
  });
  const text = (test) =>
    output
      .filter(({fileName}) => test.test(fileName))
      .map((file) => file.code ?? file.source)
      .join('\n');
  return {js: text(/\.m?js$/), css: text(/\.css$/)};
}

/** Gzipped JS an app gains from `import {…} from 'kinu'`, excluding preact. */
async function importSizes(imports) {
  const app = await mkdtemp(join(tmpdir(), 'kinu-metrics-'));
  try {
    await mkdir(join(app, 'node_modules'));
    await symlink(root, join(app, 'node_modules/kinu'), 'dir');
    return await Promise.all(
      imports.map(async (what, i) => {
        const entry = join(app, `${i}.js`);
        await writeFile(entry, `export ${what} from 'kinu';`);
        const {js} = await bundle(entry, {
          root: app,
          rollupOptions: {external: /^preact/},
        });
        // Vite keeps whitespace in ES library output; an app's build doesn't.
        const {code} = await transformWithEsbuild(js, 'app.js', {minify: true});
        return gzip(code);
      }),
    );
  } finally {
    await rm(app, {recursive: true});
  }
}

/** Distinct (example, axe rule) failures over light, dark and open overlays. */
async function accessibility() {
  const {js, css} = await bundle(join(root, 'e2e/page.tsx'), {
    root,
    esbuild: {jsx: 'automatic', jsxImportSource: 'preact'},
  });
  const axe = await readFile(
    createRequire(import.meta.url).resolve('axe-core/axe.min.js'),
    'utf8',
  );
  const browser = await chromium.launch({
    executablePath: process.env.CHROMIUM_PATH,
  });
  const failures = new Map();
  let examples = [];

  await Promise.all(
    ['light', 'dark'].map(async (colorScheme) => {
      const page = await browser.newPage({colorScheme, reducedMotion: 'reduce'});
      await page.setContent(
        '<!doctype html><html lang="en"><title>kinu</title><style>body{background:hsl(var(--k-background));color:hsl(var(--k-foreground))}</style><body>',
      );
      await page.addStyleTag({content: css});
      await page.addScriptTag({content: js, type: 'module'});
      await page.addScriptTag({content: axe});

      const audit = async (example) => {
        const found = await page.evaluate(async () => {
          const {violations} = await window.axe.run(document, {
            runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'],
            resultTypes: ['violations'],
          });
          return violations.map(({id, nodes}) => [id, nodes[0].html]);
        });
        for (const [rule, html] of found) {
          failures.set(`${example} ${rule}`, {example, rule, html});
        }
      };

      examples = await page.evaluate(() => window.examples);
      for (const example of examples) {
        const show = () => page.evaluate((name) => window.show(name), example);
        await show();
        await page.waitForTimeout(50);
        await audit(example);
        // A combobox opens on focus rather than from a trigger.
        const combobox = page.getByRole('combobox', {expanded: false}).first();
        if (await combobox.count()) {
          await combobox.focus();
          await page.waitForTimeout(50);
          await audit(example);
        }
        const triggers = page.locator('button[commandfor]');
        for (let i = 0; i < (await triggers.count()); i++) {
          await show();
          if (!(await triggers.nth(i).isVisible())) continue;
          await triggers.nth(i).click();
          await page.waitForTimeout(50);
          if (await page.locator('dialog[open], :popover-open').count()) {
            await audit(example);
          }
        }
      }
    }),
  );
  await browser.close();
  // An empty page passes every rule, so make sure there was something to audit.
  if (!examples.length) throw new Error('No docs examples were rendered');
  return {
    examples: examples.length,
    failures: [...failures.values()].sort((a, b) =>
      a.example.localeCompare(b.example),
    ),
  };
}

/** Components that demo/public/llms.txt never mentions. */
async function missingFromLlms() {
  const flat = (text) => text.toLowerCase().replaceAll('-', '');
  const llms = flat(await read('demo/public/llms.txt'));
  const components = await readdir(join(root, 'src/components'));
  return components.filter((name) => !llms.includes(flat(name)));
}

const [[button, all], a11y, llms, css] = await Promise.all([
  importSizes(['{Button}', '*']),
  accessibility(),
  missingFromLlms(),
  read('dist/index.css'),
]);

const metrics = {
  jsButton: button,
  jsAll: all,
  a11yFailures: a11y.failures.length,
};

console.log(
  JSON.stringify(
    {
      measuredAt: new Date().toISOString(),
      ...metrics,
      cssAll: gzip(css),
      a11yExamples: a11y.examples,
      a11yFailures: a11y.failures,
      missingFromLlms: llms,
    },
    null,
    2,
  ),
);

if (process.argv.includes('--check')) {
  for (const [name, limit] of Object.entries(limits)) {
    if (metrics[name] <= limit) continue;
    console.error(
      `${name} is ${metrics[name]}, over its limit of ${limit}. If it can't be smaller, raise \`limits\` in scripts/metrics.mjs and say in the pull request what the growth buys.`,
    );
    process.exitCode = 1;
  }
}
