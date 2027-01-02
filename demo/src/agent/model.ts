/**
 * Runs the model: a 4 layer transformer with 917,504 weights. This unpacks them and picks
 * tokens, and `model.c` does the arithmetic in between.
 * Trained by `demo/agent-model`, which also explains the file this reads.
 */
const HALF = 16;
const GROUP = 32;
const VOCAB = 1024;
export const LIMIT = 1024;

/** A token: its id, its chance, then pairs of what else it could have been, then what it looked at. */
export type Token = [
  id: number,
  p: number,
  others: [id: number, p: number][],
  looked: number[],
];

/** What's been read so far, so that a longer version of it only costs the new part. */
type Memory = {ids: number[]; at: number};

/** What `model.c` exports: two functions, and where it keeps four arrays. */
type Kernel = {
  memory: WebAssembly.Memory;
  read(cache: number, place: number, id: number): void;
  score(): void;
  weights: WebAssembly.Global<'i32'>;
  turns: WebAssembly.Global<'i32'>;
  looked: WebAssembly.Global<'i32'>;
  logits: WebAssembly.Global<'i32'>;
};

export async function load(file: ArrayBuffer, code: ArrayBuffer) {
  const {instance} = await WebAssembly.instantiate(code);
  const kernel = instance.exports as Kernel;
  // Made anew each time, because more memory means a new buffer.
  const floats = ({value}: WebAssembly.Global<'i32'>, n: number) =>
    new Float32Array(kernel.memory.buffer, value, n);

  // Each group of 32 weights is one byte of scale, then 4 bits a weight.
  const bytes = new Uint8Array(file);
  const n = (bytes.length / (1 + GROUP / 2)) * GROUP;
  const weights = floats(kernel.weights, n);
  for (let at = 0, i = 0; i < n; at++) {
    const scale = 2 ** (-bytes[at] / 16);
    for (let end = i + GROUP; i < end; i += 2) {
      const b = bytes[++at];
      weights[i] = ((b & 15) - 8) * scale;
      weights[i + 1] = ((b >> 4) - 8) * scale;
    }
  }
  const turns = floats(kernel.turns, LIMIT * 2 * HALF);
  for (let t = 0, o = 0; t < LIMIT; t++, o += 2 * HALF)
    for (let i = 0; i < HALF; i++) {
      const a = t * 10000 ** (-i / HALF);
      turns[o + i] = Math.cos(a);
      turns[o + HALF + i] = Math.sin(a);
    }

  /** Picks the next token. The chances given back are the model's own, before `heat`. */
  function choose(memory: Memory, heat: number): Token {
    kernel.score();
    const logits = floats(kernel.logits, VOCAB);
    const looked = floats(kernel.looked, LIMIT);
    let most = -Infinity;
    let sum = 0;
    for (const l of logits) if (l > most) most = l;
    const p = Array.from(logits, (l) => {
      const e = Math.exp(l - most);
      sum += e;
      return e;
    });
    const order = p
      .map((_, i) => i)
      .filter((i) => p[i] > sum * 1e-4)
      .sort((a, b) => p[b] - p[a]);
    const hot = order
      .map((i) => (p[i] / p[order[0]]) ** (1 / Math.max(heat, 0.01)))
      .filter((w) => w > 0.02);
    let dice = Math.random() * hot.reduce((a, b) => a + b, 0);
    let n = 0;
    while (n < hot.length - 1 && (dice -= hot[n]) > 0) n++;
    const id = order[n];
    const round = (i: number) => Math.round((p[i] / sum) * 1e3) / 1e3;
    const seen = new Set<number>();
    const last = memory.ids.length - 1;
    for (const s of Array.from({length: last}, (_, i) => i)
      .filter((s) => memory.ids[s] > 9 && looked[s] > 0.3)
      .sort((a, b) => looked[b] - looked[a]))
      if (seen.size < 4) seen.add(memory.ids[s]);
    return [
      id,
      round(id),
      order
        .filter((i) => i !== id)
        .slice(0, 4)
        .map((i) => [i, round(i)]),
      [...seen],
    ];
  }

  return {
    /** Takes 4 MiB, which is never given back. */
    memory: (): Memory => ({ids: [], at: kernel.memory.grow(64) * 65536}),
    /** Makes `memory` hold exactly `ids`, one token at a time. */
    *read(memory: Memory, ids: number[]) {
      let same = 0;
      while (
        same < memory.ids.length &&
        same < ids.length - 1 &&
        memory.ids[same] === ids[same]
      )
        same++;
      memory.ids.length = same;
      for (; same < ids.length; same++) {
        kernel.read(memory.at, memory.ids.push(ids[same]) - 1, ids[same]);
        yield;
      }
    },
    choose,
  };
}
export type Model = Awaited<ReturnType<typeof load>>;
