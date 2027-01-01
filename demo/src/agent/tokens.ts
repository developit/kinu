/** Ids 0 to 9 mark who is speaking and where a call starts, splits and ends. */
export const marks = [
  'pad',
  'user',
  'think',
  'plan',
  'say',
  'call',
  'arg',
  'run',
  'result',
  'done',
] as const;
export const mark = Object.fromEntries(marks.map((m, i) => [m, i])) as Record<
  (typeof marks)[number],
  number
>;

const byStart = new Map<string, string[]>();
let ids: Map<string, number>;
export let vocab: string[] = [];
export function setVocab(list: string[]) {
  vocab = list;
  ids = new Map(list.map((t, i) => [t, i + marks.length]));
  byStart.clear();
  for (const t of [...list].sort((a, b) => b.length - a.length))
    byStart.set(t[0], [...(byStart.get(t[0]) || []), t]);
}

/** Takes the longest token that fits, over and over. */
export function encode(text: string): number[] {
  const out: number[] = [];
  for (let i = 0; i < text.length; ) {
    const t = byStart.get(text[i])?.find((t) => text.startsWith(t, i));
    if (t) out.push(ids.get(t)!);
    i += t ? t.length : 1;
  }
  return out;
}
export const decode = (id: number) => vocab[id - marks.length] ?? '';

export type Kind = 'user' | 'think' | 'plan' | 'say' | 'call' | 'result';
/** A part of a conversation as the model sees it. Calls keep their arguments apart with tabs. */
export const encodePart = (kind: Kind, text: string) => [
  mark[kind],
  ...text
    .split('\t')
    .flatMap((t, i) => (i ? [mark.arg, ...encode(t)] : encode(t))),
  ...(kind === 'call' ? [mark.run] : kind === 'say' ? [mark.done] : []),
];
