// Gzipped JS an app adds for a popover, Radix against Kinu. Run `pnpm build` first.
// Both are minified production bundles of the same parts. React and Preact are left out.
import {execFileSync} from 'node:child_process';
import {mkdtemp, rm, writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join, resolve} from 'node:path';
import {gzipSync} from 'node:zlib';
import {build} from 'vite';

const RADIX = '@radix-ui/react-popover@1.4.1';
const dir = await mkdtemp(join(tmpdir(), 'kinu-popover-'));

async function measure(name, code, external) {
  const input = join(dir, `${name}.js`);
  await writeFile(input, code);
  const {output} = await build({
    configFile: false,
    logLevel: 'silent',
    root: dir,
    mode: 'production',
    build: {
      target: 'es2022',
      write: false,
      modulePreload: false,
      rollupOptions: {input, preserveEntrySignatures: 'strict', external},
    },
  });
  const dependencies = new Set(
    Object.keys(output[0].modules)
      .map((id) => id.match(/.*node_modules\/((?:@[^/]+\/)?[^/]+)/)?.[1])
      .filter(Boolean),
  );
  dependencies.delete('@radix-ui/react-popover');
  const {length} = gzipSync(output[0].code, {level: 9});
  console.log(`${name}: ${length} B gzip, ${dependencies.size} dependencies`);
}

try {
  await writeFile(join(dir, 'package.json'), '{"private":true}');
  execFileSync('npm', ['install', '--silent', RADIX, 'react@19', 'react-dom@19'], {cwd: dir});
  await measure(
    'radix',
    `export {Root, Trigger, Portal, Content, Close} from '@radix-ui/react-popover';`,
    /^react(-dom)?($|\/)/,
  );
  await measure(
    'kinu',
    `export {Popover, PopoverTrigger, PopoverContent, PopoverClose} from ${JSON.stringify(resolve('dist/index.js'))};`,
    /^preact/,
  );
} finally {
  await rm(dir, {recursive: true});
}
