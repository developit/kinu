/** Writes n conversations as token ids. node encode.ts 50000 seed out.bin */
import {readFileSync, writeFileSync} from 'node:fs';
import {reseed, sample} from './data.ts';
import {encodePart, setVocab} from '../src/agent/tokens.ts';

const [n, seed, out] = process.argv.slice(2);
setVocab(
  JSON.parse(readFileSync(new URL('./vocab.json', import.meta.url), 'utf8')),
);
reseed(+seed * 7919);
const all: number[] = [];
for (let i = +n; i--; ) {
  // The top bits say what the model has to come up with itself, and how much it
  // matters. What an edit changes is a few tokens, and a file of code it knows by
  // heart is hundreds. An earlier exchange is only there to be read: learning to say
  // it would teach the model to claim things without doing them.
  const {parts} = sample();
  const from = parts.findLastIndex(([kind]) => kind === 'user');
  const ids = parts.flatMap(([kind, text], at) => {
    const own =
      at <= from || kind === 'result'
        ? 0
        : kind === 'plan' || /^(edit|find)/.test(text)
          ? 3
          : text.startsWith('write')
            ? 1
            : 2;
    return encodePart(kind, text).map((id) => id | (own << 14));
  });
  if (ids.length < 768) all.push(ids.length, ...ids);
}
writeFileSync(out, Uint16Array.from(all));
