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
const busy = new Set<Memory>();
const stopped = new Set<number>();
const turn = new MessageChannel();
/** Lets messages, and other chats, go in between. */
const breathe = () =>
  new Promise<void>((go) => {
    turn.port1.addEventListener('message', () => go(), {once: true});
    turn.port2.postMessage(0);
  });
turn.port1.start();

/** Finds what a chat left behind, or takes the place of the chat that's been quiet longest. */
function recall(m: Model, key: string) {
  const idle = [...memories].find(([, memory]) => !busy.has(memory));
  const from = memories.has(key) || memories.size < 6 || !idle ? key : idle[0];
  const memory = memories.get(from) || m.memory();
  memories.delete(from);
  memories.set(key, memory);
  return memory;
}

async function answer(ask: Ask) {
  const m = await model;
  const memory = recall(m, ask.key);
  busy.add(memory);
  await write(m, memory, ask);
  busy.delete(memory);
}

async function write(m: Model, memory: Memory, {id, ids, heat}: Ask) {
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
      if (++read % 16 === 0 && memory.ids.length < text.length) {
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
  ({data}: MessageEvent<{files?: string[]; ask?: Ask; stop?: number}>) => {
    if (data.files)
      model = Promise.all(
        data.files.map(async (file) => (await fetch(file)).arrayBuffer()),
      ).then(([weights, code]) => load(weights, code));
    if (data.stop) stopped.add(data.stop);
    if (data.ask) answer(data.ask);
  },
);
