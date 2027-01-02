// Words for names and for things the model should admit it can't do.
import {readFileSync} from 'node:fs';
const [all, popular] = process.argv.slice(2);
const {words} = await import(popular);
const real = new Set(JSON.parse(readFileSync(all, 'utf8')));
console.log(
  JSON.stringify(
    words
      .getMostPopular(20000)
      .filter((w) => /^[a-z]{3,11}$/.test(w) && real.has(w))
      .slice(0, 9000),
  ),
);
