/** The agent: chats, the steps they're made of, and the loop that turns tokens into work. */
import {computed, effect, signal, type Signal} from '@preact/signals';
import {
  decode,
  encodePart,
  mark,
  marks,
  setVocab,
  vocab,
  type Kind,
} from './tokens';
import type {Token} from './model';
import type {Answer, Ask} from './worker';
import {fileTools, starter, type Files} from './project';
import {inspect, mainColor} from './sandbox';
import {think as askChrome} from './chrome';
import weights from './leaf.bin?url';
import code from './model.wasm?url';
import words from './vocab.json';

export type Step = {
  kind: Exclude<Kind, 'result'>;
  /** For a call, the tool and what it's given, with tabs between. */
  text: string;
  tokens?: Token[];
  out?: string;
  state?: 'busy' | 'ask' | 'done' | 'failed' | 'stopped';
  /** The project as it was after this step, if the step changed it. For a message, when it was sent. */
  files?: Files;
  photo?: string;
  undone?: boolean;
  /** What each helper did. */
  helpers?: Step[][];
};
export type Chat = {
  id: string;
  title: Signal<string>;
  steps: Signal<Step[]>;
  files: Signal<Files>;
  state: Signal<'idle' | 'working' | 'waiting'>;
  queue: Signal<{text: string; photo?: string}[]>;
  draft: Signal<string>;
  photo: Signal<string | undefined>;
  seen: Signal<boolean>;
};

/* ── Chats ─────────────────────────────────────────────── */
type Saved = {id: string; title: string; steps: Step[]; files: Files};
const KEY = 'kinu-agent';
let n = 0;
const create = (from: Partial<Saved> = {}): Chat => ({
  id: from.id || Date.now().toString(36) + n++,
  title: signal(from.title || 'New chat'),
  steps: signal(from.steps || []),
  files: signal(from.files || starter),
  state: signal('idle'),
  queue: signal([]),
  draft: signal(''),
  photo: signal(undefined),
  seen: signal(true),
});
const restore = (): Chat[] => {
  try {
    const saved: Saved[] = JSON.parse(localStorage.getItem(KEY)!);
    // A page that closed mid-sentence can't pick it up again.
    return saved.map((c) => create({...c, steps: settle(c.steps)}));
  } catch {
    return [];
  }
};
const settle = (steps: Step[]) =>
  steps.map((s) =>
    s.state === 'busy' || s.state === 'ask'
      ? {...s, state: 'stopped' as const}
      : s,
  );

const first = create({id: 'first'});
export const chats = signal<Chat[]>([first]);
export const current = signal<Chat>(first);
/** Settings. */
export const heat = signal(0.4);
export const readable = signal(true);
export const askFirst = signal(false);
export const engine = signal<'leaf' | 'chrome'>('leaf');
export const ready = signal(false);
export const speed = signal(0);
export const used = signal(0);

/** Called once the page is live, so that it matches the prerendered one until then. */
export function start() {
  if (ready.value) return;
  const old = restore();
  if (old.length) {
    chats.value = old;
    current.value = old[0];
  }
  effect(() => {
    const all = chats.value
      .filter((c) => c.steps.value.length)
      .map(
        (c): Saved => ({
          id: c.id,
          title: c.title.value,
          steps: c.steps.value.map(({photo, ...s}) => s),
          files: c.files.value,
        }),
      );
    // Not while it's writing, which changes this on every token.
    if (chats.value.some((c) => c.state.value === 'working')) return;
    try {
      localStorage.setItem(KEY, JSON.stringify(all));
    } catch {}
  });
  setVocab(words);
  worker = new Worker(new URL('./worker.ts', import.meta.url), {
    type: 'module',
  });
  worker.onmessage = ({data}: MessageEvent<Answer>) =>
    hearing.get(data.id)?.(data);
  worker.postMessage({
    files: [weights, code].map((file) => new URL(file, location.href).href),
  });
  ready.value = true;
}

export function open(chat: Chat) {
  current.value = chat;
  chat.seen.value = true;
}
export function add(from?: Partial<Saved>) {
  const blank = !from && chats.value.find((c) => !c.steps.value.length);
  const chat = blank || create(from);
  if (!blank) chats.value = [chat, ...chats.value];
  open(chat);
  return chat;
}
export function remove(chat: Chat) {
  stop(chat);
  const at = chats.value.indexOf(chat);
  const rest = chats.value.filter((c) => c !== chat);
  chats.value = rest.length ? rest : [create()];
  if (current.value === chat)
    open(chats.value[Math.min(at, chats.value.length - 1)]);
  return () => {
    chats.value = chats.value.toSpliced(at, 0, chat);
    open(chat);
  };
}
export const fork = (chat: Chat) =>
  add({
    title: `Copy of ${chat.title.value}`,
    steps: settle(chat.steps.value),
    files: chat.files.value,
  });
export const changed = computed(() => {
  const now = current.value.files.value;
  return [...new Set([...Object.keys(starter), ...Object.keys(now)])].filter(
    (f) => starter[f] !== now[f],
  );
});

/* ── The model ─────────────────────────────────────────── */
let worker: Worker;
let asked = 0;
const hearing = new Map<number, (a: Answer) => void>();
class Stopped extends Error {}

async function* generate(
  key: string,
  ids: number[],
  signal: AbortSignal,
): AsyncGenerator<Token> {
  const id = ++asked;
  const got: Answer[] = [];
  let wake = () => {};
  hearing.set(id, (a) => {
    got.push(a);
    wake();
  });
  const halt = () => {
    worker.postMessage({stop: id});
    wake();
  };
  signal.addEventListener('abort', halt);
  worker.postMessage({ask: {id, key, ids, heat: heat.value} satisfies Ask});
  used.value = ids.length;
  try {
    for (let count = 0; ; ) {
      while (!got.length) {
        if (signal.aborted) throw new Stopped();
        await new Promise<void>((go) => {
          wake = go;
        });
      }
      const {token, end} = got.shift()!;
      if (end) {
        speed.value = ((end.read + end.wrote) / end.ms) * 1000;
        used.value = ids.length + end.wrote;
        return;
      }
      yield token!;
      // It writes thousands of tokens a second, which nobody can read.
      if (readable.value && ++count % 2) await wait(24, signal);
    }
  } finally {
    hearing.delete(id);
    signal.removeEventListener('abort', halt);
  }
}
const wait = (ms: number, signal: AbortSignal) =>
  new Promise<void>((go, no) => {
    const quit = () => {
      clearTimeout(timer);
      no(new Stopped());
    };
    const timer = setTimeout(() => {
      signal.removeEventListener('abort', quit);
      go();
    }, ms);
    if (signal.aborted) quit();
    else signal.addEventListener('abort', quit, {once: true});
  });

/** What the model sees: the last exchange, then everything since the latest message. */
export function context(steps: Step[]) {
  const from = steps.findLastIndex((s) => s.kind === 'user');
  const before = steps.slice(0, from);
  const q = before.findLast((s) => s.kind === 'user');
  const a = before.at(-1);
  return [
    ...(q && a?.kind === 'say' ? [q, a] : []),
    ...steps.slice(from),
  ].flatMap((s) => [
    ...(s.tokens?.map((t) => t[0]) || encodePart(s.kind, s.text).slice(0, 160)),
    ...(s.out !== undefined ? encodePart('result', s.out).slice(0, 200) : []),
  ]);
}

/** Adds one token to what the agent has done so far. */
function write(steps: Step[], token: Token): Step[] {
  const [id] = token;
  const kind = marks[id];
  const last = steps.at(-1)!;
  if (id >= mark.think && id <= mark.call)
    return [...steps, {kind: kind as Step['kind'], text: '', tokens: [token]}];
  // Hot enough, it forgets to say what kind of step this is.
  if (!last.tokens || last.out !== undefined)
    return [...steps, {kind: 'say', text: decode(id), tokens: [token]}];
  return [
    ...steps.slice(0, -1),
    {
      ...last,
      text: last.text + (kind === 'arg' ? '\t' : decode(id)),
      tokens: [...last.tokens!, token],
    },
  ];
}

/* ── The loop ──────────────────────────────────────────── */
/** Where an agent's steps live, which for a helper is inside a step of its chat. */
type Place = {
  chat: Chat;
  key: string;
  signal: AbortSignal;
  steps: Step[];
  save(steps: Step[]): void;
};
const controllers = new WeakMap<Chat, AbortController>();
const answers = new WeakMap<Chat, (answer: string) => void>();

const put = (at: Place, steps: Step[]) => {
  at.steps = steps;
  at.save(steps);
};
const amend = (at: Place, change: Partial<Step>, index = at.steps.length - 1) =>
  put(at, at.steps.with(index, {...at.steps[index], ...change}));

async function work(at: Place, half = false) {
  for (let round = 0; round < 40; round++) {
    if (!half) {
      if (engine.value === 'chrome')
        put(at, await askChrome(at.steps, at.chat.files.value, at.signal));
      else
        for await (const token of generate(
          at.key,
          context(at.steps),
          at.signal,
        ))
          put(at, write(at.steps, token));
    }
    half = false;
    const last = at.steps.at(-1)!;
    if (last.kind !== 'call') return;
    amend(at, {state: 'busy'});
    const [result] = await Promise.all([
      use(at, last.text.split('\t')),
      readable.value && wait(320, at.signal),
    ]);
    amend(at, result);
  }
}

/** Waits for the person, with the step marked as theirs to answer. */
async function person(at: Place) {
  amend(at, {state: 'ask'});
  at.chat.state.value = 'waiting';
  const answer = await new Promise<string>((go, no) => {
    answers.set(at.chat, go);
    at.signal.addEventListener('abort', () => no(new Stopped()), {once: true});
  });
  at.chat.state.value = 'working';
  return answer;
}
export const answer = (chat: Chat, text: string) => answers.get(chat)?.(text);
export const NO = 'the user said no';

async function use(
  at: Place,
  [tool, ...args]: string[],
): Promise<Partial<Step>> {
  const {chat} = at;
  const now = chat.files.value;
  const done = (out: string, more: Partial<Step> = {}): Partial<Step> => ({
    out,
    state: 'done',
    ...more,
  });
  if (Object.hasOwn(fileTools, tool)) {
    const {out, files, failed} = fileTools[tool](now, ...args);
    if (!files) return done(out, {state: failed ? 'failed' : 'done'});
    if ((askFirst.value || tool === 'remove') && (await person(at)) === NO)
      return done(NO, {state: 'stopped'});
    chat.files.value = files;
    return done(out, {files});
  }
  switch (tool) {
    case 'ask':
      return done(await person(at));
    case 'photo': {
      const photo = at.steps.findLast((s) => s.kind === 'user')!.photo;
      return done(photo ? await mainColor(photo) : 'no photo');
    }
    case 'test': {
      const {passed, failures} = await inspect(now);
      return done(
        failures.length
          ? `${passed} passed, ${failures.length} failed\n${failures[0]}`
          : `${passed} passed`,
        {state: failures.length ? 'failed' : 'done'},
      );
    }
    case 'contrast': {
      const {ratio, dark} = await inspect(now);
      const low = ratio < 4.5;
      return done(
        `text on background: ${ratio.toFixed(1)}, ${low ? 'too low' : 'fine'}, background is ${dark ? 'dark' : 'light'}`,
        {state: low ? 'failed' : 'done'},
      );
    }
    case 'phone': {
      const over = (await inspect(now)).width - 360;
      return done(over > 0 ? `${over}px wider than 360px` : 'fits in 360px', {
        state: over > 0 ? 'failed' : 'done',
      });
    }
    case 'undo': {
      const steps = at.steps;
      const back = steps.findLastIndex(
        (s, i) =>
          s.kind === 'user' &&
          !s.undone &&
          i < steps.findLastIndex((x) => x.kind === 'user') &&
          s.files !== now,
      );
      if (back < 0) return done('nothing to undo');
      const {files, text} = steps[back];
      chat.files.value = files!;
      put(
        at,
        steps.map((s, i) =>
          i >= back && s.kind === 'user' ? {...s, undone: true} : s,
        ),
      );
      return done(`went back to before: ${text.slice(0, 80).split('\n')[0]}`, {
        files,
      });
    }
    case 'agents': {
      const parent = at.steps.length - 1;
      const all: Step[][] = args.map((text) => [{kind: 'user', text}]);
      amend(at, {helpers: all});
      const results = await Promise.all(
        all.map(async (steps, i) => {
          const helper: Place = {
            ...at,
            key: `${at.key}/${i}`,
            steps,
            save(s) {
              all[i] = s;
              amend(at, {helpers: [...all]}, parent);
            },
          };
          await work(helper);
          return helper.steps.at(-1)!.text;
        }),
      );
      return done(results.join('\n'));
    }
  }
  return done(`there is no tool called ${tool}`, {state: 'failed'});
}

async function go(chat: Chat, half = false) {
  const control = new AbortController();
  controllers.set(chat, control);
  chat.state.value = 'working';
  const at: Place = {
    chat,
    key: chat.id,
    signal: control.signal,
    steps: chat.steps.value,
    save(s) {
      if (!control.signal.aborted) chat.steps.value = s;
    },
  };
  try {
    await work(at, half);
  } catch (e) {
    if (!(e instanceof Stopped || control.signal.aborted)) {
      console.error(e);
      chat.steps.value = [
        ...settle(chat.steps.value),
        {kind: 'say', text: `Something went wrong: ${(e as Error).message}`},
      ];
    }
  }
  if (controllers.get(chat) !== control) return;
  chat.state.value = 'idle';
  if (chat !== current.value) chat.seen.value = false;
  const [next, ...rest] = chat.queue.value;
  if (next !== undefined && !control.signal.aborted) {
    chat.queue.value = rest;
    send(chat, next.text, next.photo);
  }
}

export function send(chat: Chat, text: string, photo?: string) {
  text = text.trim();
  if (!text) return;
  if (chat.state.value !== 'idle') {
    chat.queue.value = [...chat.queue.value, {text, photo}];
    return;
  }
  if (!chat.steps.value.length)
    chat.title.value =
      text.length > 40 ? text.slice(0, 38).trimEnd() + '…' : text;
  chat.steps.value = [
    ...chat.steps.value,
    {kind: 'user', text, photo, files: chat.files.value},
  ];
  go(chat);
}
export function stop(chat: Chat) {
  if (chat.state.value === 'idle') return;
  controllers.get(chat)?.abort();
  controllers.delete(chat);
  chat.steps.value = settle(chat.steps.value);
  chat.state.value = 'idle';
}
/** Goes back to just before a message, files included, and gives it back for editing. */
export function rewind(chat: Chat, index: number) {
  stop(chat);
  const {text, photo, files} = chat.steps.value[index];
  chat.files.value = files!;
  chat.steps.value = chat.steps.value.slice(0, index);
  chat.queue.value = [];
  return {text, photo};
}
/** Carries on as though the model had picked another token, with the files as they were. */
export function branch(
  chat: Chat,
  step: number,
  token: number,
  other: [id: number, p: number],
) {
  stop(chat);
  const before = chat.steps.value.slice(0, step);
  const {tokens = [], ...rest} = chat.steps.value[step];
  chat.files.value = before.findLast((s) => s.files)!.files!;
  let steps: Step[] = before;
  for (const t of tokens.slice(0, token)) steps = write(steps, t);
  steps = write(steps, [other[0], other[1], [], tokens[token][3]]);
  if (rest.photo) steps = steps.with(-1, {...steps.at(-1)!, photo: rest.photo});
  chat.steps.value = steps;
  go(chat, other[0] === mark.run || other[0] === mark.done);
}
/** What a token looks like to a person. */
export const spell = (id: number) => marks[id] ?? vocab[id - marks.length];
