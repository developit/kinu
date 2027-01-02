/** Picks the 1,014 pieces of text that are worth a token. node vocab.ts > vocab.json */
import {reseed, sample} from './data.ts';

reseed(99);
const counts = new Map<string, number>();
const bump = (w: string, n: number) => counts.set(w, (counts.get(w) || 0) + n);
for (let i = 0; i < 12000; i++)
  for (const [, text] of sample().parts)
    for (const w of text.match(/ ?[A-Za-z]+|\d| ?[^\sA-Za-z0-9]+|\s+/g) || [])
      bump(w, 1);

const vocab = new Set([
  '\n',
  ...Array.from({length: 95}, (_, i) => String.fromCharCode(32 + i)),
  ...'•–’“”…é',
]);
const list = [...counts].map(([w, n]) => ({n: Math.sqrt(n), bits: [...w]}));
while (vocab.size < 1014) {
  const pairs = new Map<string, number>();
  for (const {n, bits} of list)
    for (let i = 1; i < bits.length; i++) {
      const p = bits[i - 1] + '\0' + bits[i];
      pairs.set(p, (pairs.get(p) || 0) + n);
    }
  let best = '';
  let most = 0;
  for (const [p, n] of pairs)
    if (n > most) {
      most = n;
      best = p;
    }
  const [a, b] = best.split('\0');
  vocab.add(a + b);
  for (const w of list)
    for (let i = 1; i < w.bits.length; i++)
      if (w.bits[i - 1] === a && w.bits[i] === b)
        w.bits.splice(i - 1, 2, a + b);
}
console.log(JSON.stringify([...vocab]));
