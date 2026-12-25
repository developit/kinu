import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const read = (path) =>
  readFileSync(new URL('../' + path, import.meta.url), 'utf8');
for (const name of ['llms.txt', 'llms-full.txt']) {
  assert.equal(read('demo/dist/' + name), read('demo/public/' + name), name);
}

const index = read('demo/dist/llms.txt');
const routes = new Map();
for (const [, path, slug] of index.matchAll(
  /\]\(https:\/\/kinu\.sh\/(docs(?:\/([\w-]+))?)\)/g,
)) {
  routes.set(slug ?? 'overview', path);
}

for (const {slug, file} of JSON.parse(read('docs/manifest.json'))) {
  assert(routes.has(slug), 'Missing index entry: ' + slug);
  const html = read('demo/dist/' + routes.get(slug) + '/index.html');
  assert(html.includes(`<section id="${slug}">`), 'Wrong page: ' + slug);
  const tables = read('docs/' + file).match(/^\| Prop \|/gm)?.length ?? 0;
  assert(
    (html.match(/<th>Prop<\/th>/g)?.length ?? 0) === tables,
    'Broken prop table: ' + slug,
  );
}
console.log(`Verified both references and ${routes.size} prerendered routes`);
