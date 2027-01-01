/** Lets the model that Chrome ships on desktop drive the same tools. */
import {signal} from '@preact/signals';
import type {Files} from './project';
import type {Step} from './run';

type Session = {
  prompt(input: unknown, options: unknown): Promise<string>;
  destroy(): void;
};
type Api = {
  availability(o: unknown): Promise<string>;
  create(o: unknown): Promise<Session>;
};
const api = () => (globalThis as {LanguageModel?: Api}).LanguageModel;
const languages = {
  expectedInputs: [{type: 'text', languages: ['en']}],
  expectedOutputs: [{type: 'text', languages: ['en']}],
};

/** '' until known, then what the browser says, or how much of it has arrived. */
export const chrome = signal('');
export const check = async () => {
  chrome.value =
    (await api()
      ?.availability(languages)
      .catch(() => '')) || 'unavailable';
};
/** Downloads it if it has to, which the browser only allows after a click. */
export async function prepare() {
  const session = await api()!.create({
    ...languages,
    monitor: (m: EventTarget) =>
      m.addEventListener('downloadprogress', (e) => {
        chrome.value = `${Math.round((e as ProgressEvent).loaded * 100)}%`;
      }),
  });
  session.destroy();
  chrome.value = 'available';
}

const tools: Record<string, [args: string[], what: string]> = {
  find: [['text'], 'Show lines that contain some text.'],
  edit: [
    ['file', 'from', 'to'],
    'Replace text in a file. "from" has to match exactly.',
  ],
  write: [
    ['file', 'content'],
    'Create or replace a file. New scripts also need a <script src> line in index.html, after timer.js.',
  ],
  remove: [['file'], 'Delete a file.'],
  test: [[], 'Run the tests. Do this after any change.'],
  photo: [[], 'Get the main color of the photo the user attached.'],
  contrast: [[], 'Measure the text against the background.'],
  phone: [[], 'Check that the page fits on a phone.'],
  undo: [[], 'Go back to before the previous message.'],
  ask: [
    ['question', 'option1', 'option2', 'option3'],
    'Ask the user to choose, when the request leaves out something that matters.',
  ],
  reply: [['text'], 'Answer the user. This ends your turn.'],
};
const schema = {
  type: 'object',
  properties: {
    thought: {type: 'string'},
    tool: {enum: Object.keys(tools)},
    args: {type: 'array', items: {type: 'string'}},
  },
  required: ['thought', 'tool', 'args'],
};
const system = (
  files: Files,
) => `You are a coding agent working on a small tea timer web page. Work in small steps, one tool at a time. Keep replies to one or two short sentences.

Tools:
${Object.entries(tools)
  .map(([name, [args, what]]) => `${name}(${args.join(', ')}): ${what}`)
  .join('\n')}

Files:
${Object.entries(files)
  .map(([name, text]) => `--- ${name}\n${text}`)
  .join('\n')}`;

/** Takes the next step, or two: a thought and then a call or a reply. */
export async function think(
  steps: Step[],
  files: Files,
  abort: AbortSignal,
): Promise<Step[]> {
  const turns = steps.flatMap((s) => {
    if (s.kind === 'user')
      return [
        {role: 'user', content: s.text + (s.photo ? '\n(photo attached)' : '')},
      ];
    const [tool, ...args] =
      s.kind === 'say' ? ['reply', s.text] : s.text.split('\t');
    if (s.kind !== 'say' && s.kind !== 'call') return [];
    return [
      {role: 'assistant', content: JSON.stringify({thought: '', tool, args})},
      ...(s.out === undefined
        ? []
        : [{role: 'user', content: `Result: ${s.out}`}]),
    ];
  });
  const session = await api()!.create({
    ...languages,
    initialPrompts: [
      {role: 'system', content: system(files)},
      ...turns.slice(0, -1),
    ],
    signal: abort,
  });
  try {
    const {thought, tool, args} = JSON.parse(
      await session.prompt([turns.at(-1)], {
        responseConstraint: schema,
        signal: abort,
      }),
    );
    const next: Step =
      tool === 'reply'
        ? {kind: 'say', text: args.join('\n')}
        : {
            kind: 'call',
            // Tabs separate arguments, so none of them can hold one.
            text: [tool, ...args]
              .map((a) => a.replaceAll('\t', '  '))
              .join('\t'),
          };
    return [
      ...steps,
      ...(thought ? [{kind: 'think' as const, text: thought}] : []),
      next,
    ];
  } finally {
    session.destroy();
  }
}
