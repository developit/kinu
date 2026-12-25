import {mkdirSync, readFileSync, writeFileSync, existsSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
import assert from 'node:assert/strict';

process.chdir(fileURLToPath(new URL('..', import.meta.url)));
const {apiFor, checkCoverage, example, validate} = await import(
  './docs-api.mjs'
);
const {default: metadata} = await import('../docs/metadata.mjs');
const {version, peerDependencies} = JSON.parse(
  readFileSync('package.json', 'utf8'),
);
const check = process.argv.includes('--check');
const base = 'https://kinu.sh';
const code = (value) => '`' + value + '`';
const fence = (snippet) => '```tsx\n' + snippet + '\n```';
const list = (rows) => rows.map((row) => '- ' + row).join('\n');
const output = new Map();

function describe(renders) {
  if (renders === 'provider')
    return 'Provides context without rendering an element.';
  if (renders === 'decorator')
    return 'Decorates its child. Pass a single element that accepts the forwarded props.';
  const element = (tag) =>
    (/^[aeiou]/.test(tag) ? 'an ' : 'a ') + code('<' + tag + '>');
  if (typeof renders === 'string') return 'Renders ' + element(renders) + '.';
  return `Renders ${element(renders.tag)} by default, or ${element(renders.alternate)} when ${renders.props.map(code).join(' or ')} is provided.`;
}

function reference(page, compact) {
  const sections = [];
  for (const {names, renders, props} of page.api) {
    const title = names
      .filter((n) => !compact || !n.deprecated)
      .map((n) => n.name + (n.deprecated ? ' (deprecated)' : ''))
      .join(', ');
    if (!title) continue;
    sections.push('### ' + title);
    if (renders) sections.push(describe(renders));
    if (!props.length) continue;
    if (compact) {
      sections.push(
        list(
          props.map(
            (p) =>
              code(p.name + ': ' + p.type) +
              (p.fallback ? ' (default ' + p.fallback + ')' : '') +
              (p.doc ? ' — ' + p.doc : ''),
          ),
        ),
      );
    } else {
      sections.push(
        [
          '| Prop | Type | Default | Description |',
          '| --- | --- | --- | --- |',
          ...props.map(
            (p) =>
              '| ' +
              [code(p.name), code(p.type), p.fallback || '—', p.doc]
                .map((cell) => cell.replaceAll('|', '\\|'))
                .join(' | ') +
              ' |',
          ),
        ].join('\n'),
      );
    }
  }
  return sections.join('\n\n');
}

function render(page, agent) {
  if (page.body) return agent ? page.body.replace(/^# /, '## ') : page.body;
  return [
    (agent ? '## ' : '# ') + page.title,
    page.description,
    !agent && '## Usage',
    fence(page.snippet),
    !agent && '## API',
    reference(page, agent),
    page.notes?.length && (agent ? '' : '## Notes\n\n') + list(page.notes),
    !agent &&
      '---\n\n_Source: ' +
        code('src/components/' + page.folder + '/index.tsx') +
        '_',
  ]
    .filter(Boolean)
    .join('\n\n');
}

const pages = metadata
  .map((entry) => {
    const file = entry.folder ? 'components/' + entry.slug + '.md' : entry.file;
    const page = {
      ...entry,
      file,
      order: entry.order ?? 0,
      description: entry.description ?? '',
    };
    if (entry.section === 'Components')
      page.api = apiFor(entry.folder ?? entry.slug);
    if (entry.folder) {
      page.snippet = example(entry.usage);
      output.set('docs/' + file, render(page, false) + '\n');
    } else {
      page.body = readFileSync('docs/' + file, 'utf8').trim();
    }
    return page;
  })
  .sort(
    (a, b) =>
      b.section.localeCompare(a.section) ||
      a.order - b.order ||
      a.category.localeCompare(b.category) ||
      a.title.localeCompare(b.title),
  );

const manifest = pages.map(
  ({slug, title, section, category, order, file, description}) => ({
    slug,
    title,
    section,
    category,
    order,
    file,
    description,
  }),
);
output.set('docs/manifest.json', JSON.stringify(manifest, null, 2) + '\n');

const components = pages.filter((p) => p.api);
const foundations = pages.filter((p) => !p.api);
checkCoverage(new Set(components.map((p) => p.folder ?? p.slug)));
const bySlug = new Map(pages.map((p) => [p.slug, p]));
assert.equal(bySlug.size, pages.length, 'Duplicate documentation slug');

const url = (page) =>
  base + (page.slug === 'overview' ? '/docs' : '/docs/' + page.slug);

function summary(page) {
  const names = page.api?.flatMap((group) =>
    group.names.filter((n) => !n.deprecated).map((n) => n.name),
  );
  const label = names?.join(', ') || page.title;
  // Favor the constrained props agents cannot infer from native HTML.
  const hints = [];
  for (const group of page.api ?? []) {
    const owner = group.names.find((n) => !n.deprecated);
    if (!owner) continue;
    for (const prop of group.props) {
      if (!prop.type.includes("'") || prop.type.startsWith('native ')) continue;
      const prefix = group === page.api[0] ? '' : owner.name + '.';
      hints.push(
        code(prefix + prop.name + ': ' + prop.type.replace(/ \| null$/, '')),
      );
    }
  }
  return [`[${label}](${url(page)})`, page.description, ...hints]
    .filter(Boolean)
    .join(' ');
}

function agents(full) {
  const parts = [
    '# Kinu ' + version,
    '> Preact UI toolkit for ' +
      code('preact@' + peerDependencies.preact) +
      '.',
    bySlug.get('overview').body.replace(/^# .*\n+/, ''),
  ];
  if (full) {
    for (const page of foundations) {
      if (page.slug === 'overview') continue;
      parts.push(page.body.replace(/^#(?=#* )/gm, '##'));
      if (page.slug === 'theming') {
        const css = readFileSync('src/variables.css', 'utf8');
        const tokens = new Set(
          [...css.matchAll(/^\s*(--k-[\w-]+):/gm)].map((m) => m[1]),
        );
        parts.push('### Global token names', [...tokens].map(code).join(', '));
      }
    }
    parts.push(
      '## Component reference',
      'Import top-level names from `kinu`. Dotted names are properties. Each example stands alone. API lists focus on component props. `?` means optional. Defaults describe omission, not necessarily accepted literal values.',
    );
    for (const page of components) parts.push(render(page, true));
  } else {
    parts.push(
      '## Examples',
      'Each snippet is independent. In the index, dotted names are members and other names are imports. Selected literal props are shown inline.',
    );
    for (const slug of ['dialog', 'combobox', 'dropdown-menu'])
      parts.push(fence(bySlug.get(slug).snippet));
    parts.push(
      '## Reference',
      list([
        `[Full offline reference](${base}/llms-full.txt): prop types, defaults, examples and usage notes.`,
        ...foundations.map(summary),
      ]),
    );
    for (const [category, group] of Object.entries(
      Object.groupBy(components, (p) => p.category),
    ))
      parts.push('## ' + category, list(group.map(summary)));
  }
  const text = parts.join('\n\n') + '\n';
  assert.equal(text.match(/^# /gm)?.length, 1, 'Expected a single title');
  for (const page of pages) {
    if (full) {
      if (page.api)
        assert(
          text.includes(
            page.snippet ? fence(page.snippet) : render(page, true),
          ),
          page.slug,
        );
    } else {
      assert(text.includes(`(${url(page)})`), page.slug);
    }
  }
  assert(!text.includes('/node_modules/'), 'Nonportable type');
  return text;
}

output.set('demo/public/llms.txt', agents(false));
output.set('demo/public/llms-full.txt', agents(true));
// Keep internal styling attributes out of copyable markup and prose.
for (const [file, body] of output) {
  const outsideCSS = body.replace(/^```css\n[\s\S]*?^```/gm, '');
  assert(
    !/\bk\s*=/.test(outsideCSS),
    'Use k selectors only in CSS blocks: ' + file,
  );
}
if (check || !process.argv.includes('--fast')) {
  validate(
    pages.map((p) => [p.slug, render(p, false)]),
    process.argv.includes('--dist'),
  );
}

if (!check) mkdirSync('docs/components', {recursive: true});
const stale = [];
for (const [file, body] of output) {
  if (existsSync(file) && readFileSync(file, 'utf8') === body) continue;
  if (check) stale.push(file);
  else writeFileSync(file, body);
}
if (stale.length)
  throw Error('Run `pnpm run docs` to regenerate:\n' + stale.join('\n'));
