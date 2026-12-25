import 'kinu/style.css';
import {ToastContainer} from 'kinu';
import {type ComponentType, h, render} from 'preact';

type Example = {Demo: ComponentType};
const examples = Object.fromEntries(
  Object.entries(
    import.meta.glob<Example>('../../docs/examples/*.tsx', {eager: true}),
  ).map(([path, {Demo}]) => [path.replace(/^.*\/|\.tsx$/g, ''), Demo]),
);

/** Mounts one docs example at a time; driven by scripts/metrics.mjs. */
Object.assign(window, {
  examples: Object.keys(examples),
  show(name: string) {
    render(null, document.body);
    render([h(examples[name], {}), h(ToastContainer, {})], document.body);
  },
});
