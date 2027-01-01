/** Keeps the model off the main thread, and lets several chats share it a token at a time. */
import {mark} from './tokens';
import {LIMIT, load, type Model, type Token} from './model';

export type Ask = {id: number; key: string; ids: number[]; heat: number};
export type Answer = {
  id: number;
  token?: Token;
  end?: {read: number; wrote: number; ms: number};
};

let model: Promise<Model>;
type Memory = ReturnType<Model['memory']>;
const memories = new Map<string, Memory>();
const stopped = new Set<number>();
const turn = new MessageChannel();
/** Lets messages, and other chats, go in between. */
const breathe = () =>
  new Promise<void>((go) => {
    turn.port1.addEventListener('message', () => go(), {once: true});
    turn.port2.postMessage(0);
  });
turn.port1.start();

async function answer({id, key, ids, heat}: Ask) {
  const m = await model;
  const memory = memories.get(key) || m.memory();
  memories.delete(key);
  memories.set(key, memory);
  if (memories.size > 6) memories.delete(memories.keys().next().value!);

  let read = 0;
  let wrote = 0;
  let ms = 0;
  let since = performance.now();
  // Never between reading the last token and choosing the next one, because what the
  // model makes of a text is in arrays that every chat shares.
  const rest = async () => {
    ms += performance.now() - since;
    await breathe();
    since = performance.now();
  };
  const text = [...ids];
  while (text.length < LIMIT) {
    for (const _ of m.read(memory, text))
      if (++read % 4 === 0 && memory.ids.length < text.length) {
        await rest();
        if (stopped.delete(id)) return;
      }
    const token = m.choose(memory, heat);
    wrote++;
    postMessage({id, token} satisfies Answer);
    text.push(token[0]);
    if (token[0] === mark.run || token[0] === mark.done) break;
    if (wrote % 4 === 0) {
      await rest();
      if (stopped.delete(id)) return;
    }
  }
  ms += performance.now() - since;
  postMessage({id, end: {read: read - wrote + 1, wrote, ms}} satisfies Answer);
}

addEventListener(
  'message',
  ({data}: MessageEvent<{file?: string; ask?: Ask; stop?: number}>) => {
    if (data.file)
      model = fetch(data.file)
        .then((r) => r.arrayBuffer())
        .then(load);
    if (data.stop) stopped.add(data.stop);
    if (data.ask) answer(data.ask);
  },
);
