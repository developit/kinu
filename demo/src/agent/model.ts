/**
 * Runs the model: a 4 layer transformer with 917,504 weights, in plain arrays.
 * Trained by `demo/agent-model`, which also explains the file this reads.
 */
const D = 128;
const LAYERS = 4;
const HEADS = 4;
const H = D / HEADS;
const VOCAB = 1024;
const GROUP = 32;
export const LIMIT = 1024;

/** A token: its id, its chance, then pairs of what else it could have been, then what it looked at. */
export type Token = [
  id: number,
  p: number,
  others: [id: number, p: number][],
  looked: number[],
];

type Layer = {
  qkv: Float32Array;
  out: Float32Array;
  up: Float32Array;
  down: Float32Array;
};
/** What's been read so far, so that a longer version of it only costs the new part. */
type Memory = {ids: number[]; k: Float32Array[]; v: Float32Array[]};

/** y = W x */
function multiply(w: Float32Array, x: Float32Array, y: Float32Array) {
  const n = x.length;
  for (let i = 0, o = 0; i < y.length; i++) {
    let a = 0;
    let b = 0;
    let c = 0;
    let d = 0;
    for (let j = 0; j < n; j += 4, o += 4) {
      a += w[o] * x[j];
      b += w[o + 1] * x[j + 1];
      c += w[o + 2] * x[j + 2];
      d += w[o + 3] * x[j + 3];
    }
    y[i] = a + b + c + d;
  }
  return y;
}

/** Scales x to a mean square of 1. */
function norm(x: Float32Array, y: Float32Array, from = 0, n = x.length) {
  let sum = 0;
  for (let i = from; i < from + n; i++) sum += x[i] * x[i];
  const s = 1 / Math.sqrt(sum / n + 1e-5);
  for (let i = from; i < from + n; i++) y[i] = x[i] * s;
  return y;
}

export function load(file: ArrayBuffer) {
  const bytes = new Uint8Array(file);
  let at = 0;
  // Each group of 32 weights is one byte of scale, then 4 bits a weight.
  const read = (n: number) => {
    const w = new Float32Array(n);
    for (let i = 0; i < n; at++) {
      const scale = 2 ** (-bytes[at] / 16);
      for (let end = i + GROUP; i < end; i += 2) {
        const b = bytes[++at];
        w[i] = ((b & 15) - 8) * scale;
        w[i + 1] = ((b >> 4) - 8) * scale;
      }
    }
    return w;
  };
  const words = read(VOCAB * D);
  const layers: Layer[] = Array.from({length: LAYERS}, () => ({
    qkv: read(3 * D * D),
    out: read(D * D),
    up: read(4 * D * D),
    down: read(4 * D * D),
  }));

  const half = H / 2;
  const cos = new Float32Array(LIMIT * half);
  const sin = new Float32Array(LIMIT * half);
  for (let t = 0; t < LIMIT; t++)
    for (let i = 0; i < half; i++) {
      const a = t * 10000 ** (-i / half);
      cos[t * half + i] = Math.cos(a);
      sin[t * half + i] = Math.sin(a);
    }
  /** Turns a query or key by its place in the text. */
  const place = (x: Float32Array, from: number, t: number) => {
    for (let i = 0; i < half; i++) {
      const a = x[from + i];
      const b = x[from + half + i];
      const c = cos[t * half + i];
      const s = sin[t * half + i];
      x[from + i] = a * c - b * s;
      x[from + half + i] = a * s + b * c;
    }
  };

  const x = new Float32Array(D);
  const y = new Float32Array(D);
  const qkv = new Float32Array(3 * D);
  const mixed = new Float32Array(D);
  const wide = new Float32Array(4 * D);
  const weights = new Float32Array(LIMIT);
  const logits = new Float32Array(VOCAB);
  const looked = new Float32Array(LIMIT);

  /** Reads one token, and leaves in `x` what the model makes of the text so far. */
  function read1(memory: Memory, id: number) {
    const t = memory.ids.push(id) - 1;
    for (let i = 0; i < D; i++) x[i] = words[id * D + i] * 8;
    looked.fill(0, 0, t + 1);
    layers.forEach((layer, l) => {
      const ks = memory.k[l];
      const vs = memory.v[l];
      multiply(layer.qkv, norm(x, y), qkv);
      for (let h = 0; h < HEADS; h++) {
        const q = h * H;
        const k = D + q;
        for (const from of [q, k]) {
          norm(qkv, qkv, from, H);
          place(qkv, from, t);
        }
      }
      ks.set(qkv.subarray(D, 2 * D), t * D);
      vs.set(qkv.subarray(2 * D), t * D);
      mixed.fill(0);
      for (let h = 0; h < HEADS; h++) {
        const q = h * H;
        let most = -Infinity;
        let sum = 0;
        for (let s = 0, o = q; s <= t; s++, o += D) {
          let dot = 0;
          for (let i = 0; i < H; i++) dot += qkv[q + i] * ks[o + i];
          weights[s] = dot *= 1.5 / Math.sqrt(H);
          if (dot > most) most = dot;
        }
        for (let s = 0; s <= t; s++)
          sum += weights[s] = Math.exp(weights[s] - most);
        for (let s = 0, o = q; s <= t; s++, o += D) {
          const w = weights[s] / sum;
          if (l > 1) looked[s] += w;
          if (w > 1e-4)
            for (let i = 0; i < H; i++) mixed[q + i] += w * vs[o + i];
        }
      }
      multiply(layer.out, mixed, y);
      for (let i = 0; i < D; i++) x[i] += y[i];
      multiply(layer.up, norm(x, y), wide);
      for (let i = 0; i < 4 * D; i++)
        wide[i] = wide[i] > 0 ? wide[i] * wide[i] : 0;
      multiply(layer.down, wide, y);
      for (let i = 0; i < D; i++) x[i] += y[i];
    });
  }

  /** Picks the next token. The chances given back are the model's own, before `heat`. */
  function choose(memory: Memory, heat: number): Token {
    multiply(words, norm(x, y), logits);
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
    memory: (): Memory => ({
      ids: [],
      k: layers.map(() => new Float32Array(LIMIT * D)),
      v: layers.map(() => new Float32Array(LIMIT * D)),
    }),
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
        read1(memory, ids[same]);
        yield;
      }
    },
    choose,
  };
}
export type Model = ReturnType<typeof load>;
