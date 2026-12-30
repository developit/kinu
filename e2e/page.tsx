import 'kinu/style.css';
import {ToastContainer} from 'kinu';
import {type ComponentType, render} from 'preact';

type Example = {Demo: ComponentType};
const load = (files: Record<string, Example>) =>
  Object.fromEntries(
    Object.entries(files).map(([path, {Demo}]) => [path.replace(/^.*\/|\.tsx$/g, ''), Demo]),
  );
const examples = load(import.meta.glob<Example>('../docs/examples/*.tsx', {eager: true}));
const fixtures = load(import.meta.glob<Example>('./fixtures/*.tsx', {eager: true}));

function show(name: string) {
  const Demo = examples[name] || fixtures[name];
  render(null, document.body);
  render(
    <>
      <Demo />
      <ToastContainer />
    </>,
    document.body,
  );
}

/* Mounts one docs example at a time: scripts/metrics.mjs calls show(), and the
 * browser tests name one in the URL. */
Object.assign(window, {examples: Object.keys(examples), show});
if (location.hash) show(location.hash.slice(1));
