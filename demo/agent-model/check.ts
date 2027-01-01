/** How often the model makes the right call, given everything before it. node check.ts MODEL.bin [n] [seed] */
import {readFileSync} from 'node:fs';
import {reseed, sample} from './data.ts';
import {load} from '../src/agent/model.ts';
import {decode, encodePart, mark, setVocab} from '../src/agent/tokens.ts';

setVocab(
  JSON.parse(readFileSync(new URL('./vocab.json', import.meta.url), 'utf8')),
);
const file = (path: string | URL) => new Uint8Array(readFileSync(path)).buffer;
const model = await load(
  file(process.argv[2]),
  file(new URL('../src/agent/model.wasm', import.meta.url)),
);
const memory = model.memory();
reseed(+(process.argv[4] || 424242));
const tally: Record<string, [right: number, all: number]> = {};
let shown = 0;
let tokens = 0;
const since = performance.now();
for (let n = +(process.argv[3] || 60); n--; ) {
  const {parts, kind} = sample();
  const ids: number[] = [];
  let right = true;
  for (const part of parts) {
    const gold = encodePart(...part);
    if (part[0] === 'call' || part[0] === 'say') {
      const got: number[] = [];
      while (got.length < gold.length + 20 && ids.length + got.length < 1020) {
        for (const _ of model.read(memory, [...ids, ...got])) tokens++;
        const [id] = model.choose(memory, 0);
        got.push(id);
        if (id === mark.run || id === mark.done) break;
      }
      // Any wording will do for a reply, but a call has to be exact.
      const text = (list: number[]) =>
        list.map((id) => (id === mark.arg ? '⇥' : decode(id))).join('');
      if (
        part[0] === 'call'
          ? text(got) !== text(gold) &&
            !(part[1] === 'test' && got[0] === mark.think)
          : got[0] !== mark.say && got[0] !== mark.think
      ) {
        right = false;
        if (shown++ < 25)
          console.log(
            `${kind}: ${parts.findLast((p) => p[0] === 'user')![1]}\n  want ${part[0]} ${text(gold).slice(0, 160)}\n  got  ${got[0]} ${text(got).slice(0, 160)}`,
          );
      }
    }
    ids.push(...gold);
  }
  tally[kind] ??= [0, 0];
  tally[kind][0] += +right;
  tally[kind][1]++;
}
console.log(
  Object.entries(tally)
    .map(([k, [a, b]]) => `${k} ${a}/${b}`)
    .join(', '),
);
console.log(
  Object.values(tally).reduce((s, [a]) => s + a, 0),
  'right,',
  Math.round((tokens / (performance.now() - since)) * 1000),
  'tokens a second',
);
