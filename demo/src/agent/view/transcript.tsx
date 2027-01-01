import {
  Accordion,
  Badge,
  Button,
  Card,
  FileInput,
  Input,
  Item,
  Label,
  List,
  Meter,
  PopoverContent,
  Popover,
  Radio,
  RadioGroup,
  ScrollArea,
  Timeline,
  TimelineEntry,
  Tooltip,
  toast,
} from 'kinu';
import {signal} from '@preact/signals';
import {
  answer,
  branch,
  current,
  fork,
  NO,
  rewind,
  send,
  spell,
  type Chat,
  type Step,
} from '../run';
import {marks} from '../tokens';
import {diff, count, type Line} from '../diff';
import {Icon} from './icon';
import {pane} from './state';
import {useLayoutEffect, useRef} from 'preact/hooks';

/** Shows the tokens themselves, shaded by how sure the model was. */
export const xray = signal(false);

/* ── Words ─────────────────────────────────────────────── */
/** The little Markdown the model knows: code, lists and paragraphs. */
const inline = (text: string) =>
  text
    .split(/(`[^`]+`)/)
    .map((t) => (/^`.+`$/.test(t) ? <Code text={t.slice(1, -1)} /> : t));
const Code = ({text}: {text: string}) => (
  <code>
    {CSS.supports('color', text) && (
      <i class="swatch" style={{background: text}} />
    )}
    {text}
  </code>
);
const Prose = ({text}: {text: string}) => (
  <div class="say">
    {text.split(/\n\n+/).map((block) =>
      block.startsWith('- ') ? (
        <ul>
          {block.split('\n').map((line) => (
            <li>{inline(line.replace(/^- /, ''))}</li>
          ))}
        </ul>
      ) : (
        <p>{inline(block)}</p>
      ),
    )}
  </div>
);
export const Diff = ({lines}: {lines: Line[]}) => (
  <pre class="diff">
    {lines.map(([sign, text]) => (
      <span class={sign === '+' ? 'added' : sign === '-' ? 'removed' : ''}>
        {sign} {text}
        {'\n'}
      </span>
    ))}
  </pre>
);

/* ── Steps ─────────────────────────────────────────────── */
const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? '' : 's'}`;
type Look = {
  verb: string;
  what?: string;
  note?: string;
  lines?: Line[];
  out?: string;
};
const look = ({text, out, state, files}: Step): Look => {
  const [tool, a = '', b = '', c = ''] = text.split('\t');
  const busy = state === 'busy' || state === 'ask' || !state;
  const lines =
    tool === 'edit'
      ? diff(b, c)
      : tool === 'write'
        ? diff(undefined, b.trimEnd()).filter((l) => l[0] === '+')
        : undefined;
  const size = lines && count(lines);
  const note =
    size &&
    [size[0] && `+${size[0]}`, size[1] && `−${size[1]}`]
      .filter(Boolean)
      .join(' ');
  switch (tool) {
    case 'find':
      return {
        verb: busy ? 'Finding' : 'Found',
        what: a.replace(/:$/, ''),
        out,
        ...(out === 'nothing found' && {verb: 'Looked for'}),
      };
    case 'files':
      return {verb: 'Listed', what: 'the files', out};
    case 'edit':
      return {
        verb: busy ? 'Editing' : files ? 'Edited' : 'Left',
        what: a,
        note: files || busy ? note : out,
        lines,
      };
    case 'write':
      return {
        verb: busy ? 'Writing' : files ? 'Wrote' : 'Left',
        what: a,
        note: files || busy ? note : out,
        lines,
      };
    case 'remove':
      return {
        verb: busy ? 'Deleting' : out === NO ? 'Kept' : 'Deleted',
        what: a,
      };
    case 'test':
      return {
        verb: busy ? 'Running' : 'Ran',
        what: 'the tests',
        note: out?.split('\n')[0],
        out: out?.split('\n')[1],
      };
    case 'contrast':
      return {
        verb: busy ? 'Measuring' : 'Measured',
        what: 'the contrast',
        note: out?.match(/[\d.]+/)?.[0],
        out,
      };
    case 'phone':
      return {verb: 'Opened', what: 'at phone size', note: out};
    case 'photo':
      return {verb: 'Looked at', what: 'the photo', note: out};
    case 'undo':
      return {verb: 'Went back', what: out?.replace(/^went back to /, '')};
    case 'agents':
      return {
        verb: busy ? 'Asking' : 'Asked',
        what: plural(text.split('\t').length - 1, 'helper'),
      };
  }
  return {verb: tool, what: a, out};
};

const Row = ({step}: {step: Step}) => {
  if (step.kind === 'think')
    return (
      <TimelineEntry class="thought">
        <span>{step.text}</span>
      </TimelineEntry>
    );
  const {verb, what, note, lines, out} = look(step);
  const state = step.state === 'ask' ? 'busy' : step.state || 'busy';
  const line = (
    <>
      <b>{verb}</b>
      <span>{what}</span>
      {note && <time>{note}</time>}
    </>
  );
  return (
    <TimelineEntry state={state}>
      {step.helpers ? (
        <div>
          {step.helpers.map(([ask, ...steps]) => (
            <Trace
              label={ask.text}
              steps={steps}
              busy={!steps.some((s) => s.kind === 'say')}
            />
          ))}
        </div>
      ) : lines || out ? (
        <Accordion peek open={state === 'failed' || undefined}>
          <summary>{line}</summary>
          {lines ? <Diff lines={lines} /> : <pre>{out}</pre>}
        </Accordion>
      ) : (
        line
      )}
    </TimelineEntry>
  );
};

const list = new Intl.ListFormat('en');
/** One line for all of it, such as "Edited style.css and ran the tests". */
const summarize = (steps: Step[]) => {
  const calls = steps.filter((s) => s.kind === 'call');
  const files = (tool: string) => [
    ...new Set(
      calls
        .filter(
          (s) =>
            s.text.startsWith(tool + '\t') && (s.files || s.state === 'busy'),
        )
        .map((s) => s.text.split('\t')[1]),
    ),
  ];
  const parts: string[] = [];
  const add = (verb: string, names: string[]) => {
    if (names.length)
      parts.push(
        `${verb} ${names.length > 2 ? plural(names.length, 'file') : list.format(names)}`,
      );
  };
  const wrote = files('write');
  add('wrote', wrote);
  add('edited', files('edit'));
  add('deleted', files('remove'));
  for (const [tool, text] of [
    ['test', 'ran the tests'],
    ['contrast', 'measured the contrast'],
    ['phone', 'tried a phone size'],
    ['photo', 'looked at the photo'],
    ['undo', 'went back'],
    ['agents', 'asked for help'],
  ])
    if (calls.some((s) => s.text.split('\t')[0] === tool)) parts.push(text);
  const text =
    list.format(parts) ||
    (calls.length ? 'looked at the code' : 'thought about it');
  return text[0].toUpperCase() + text.slice(1);
};
const Trace = ({
  steps,
  busy,
  label,
}: {steps: Step[]; busy: boolean; label?: string}) => {
  const text =
    label ||
    (busy
      ? steps.findLast((s) => s.kind === 'think')?.text.split(/(?<=\.) /)[0] ||
        'Working'
      : summarize(steps));
  const say = label && steps.findLast((s) => s.kind === 'say')?.text;
  return (
    <Accordion peek busy={busy}>
      <summary>
        <span key={busy ? 'busy' : text}>
          {label ? (
            <>
              <b>{label}</b> {say && !busy && inline(say)}
            </>
          ) : (
            text
          )}
        </span>
      </summary>
      <Timeline>
        {steps
          .filter((s) => s.kind !== 'say')
          .map((s, i) => (
            <Row key={i} step={s} />
          ))}
      </Timeline>
    </Accordion>
  );
};
const Plan = ({
  items,
  at,
  done,
  stopped,
}: {items: string[]; at: number; done: boolean; stopped: boolean}) => (
  <Timeline class="plan" aria-label="Plan">
    {items.map((text, i) => (
      <TimelineEntry
        key={i}
        state={
          done || i < at
            ? 'done'
            : stopped
              ? 'stopped'
              : i === at
                ? 'busy'
                : 'next'
        }
      >
        {text}
      </TimelineEntry>
    ))}
  </Timeline>
);

/* ── Questions ─────────────────────────────────────────── */
const Question = ({chat, step}: {chat: Chat; step: Step}) => {
  const [, question, ...options] = step.text.split('\t');
  const reply = (text: string, photo?: string) => {
    if (photo)
      chat.steps.value = chat.steps.value.map((s, i, all) =>
        i === all.findLastIndex((x) => x.kind === 'user') ? {...s, photo} : s,
      );
    if (text) answer(chat, text);
  };
  if (options[0] === 'a photo')
    return (
      <div class="ask">
        <p>{question}</p>
        <FileInput
          dropzone
          accept="image/*"
          aria-label={question}
          onChange={async (e) => {
            const file = e.currentTarget.files?.[0];
            if (file) {
              const {mainColor} = await import('../sandbox');
              const url = URL.createObjectURL(file);
              reply(await mainColor(url), url);
            }
          }}
        />
      </div>
    );
  return (
    <form
      class="ask"
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        reply(String(data.get('other') || data.get('choice') || '').trim());
      }}
    >
      <RadioGroup cards role="radiogroup" aria-label={question}>
        <p>{question}</p>
        {options.map((o, i) => (
          <Label>
            <Radio name="choice" value={o} defaultChecked={!i} />
            {o}
          </Label>
        ))}
      </RadioGroup>
      <div class="row">
        <Input
          name="other"
          aria-label="Something else"
          placeholder="Something else"
        />
        <Button>Answer</Button>
      </div>
    </form>
  );
};
const Permission = ({chat, step}: {chat: Chat; step: Step}) => {
  const {what, lines} = look(step);
  const remove = step.text.startsWith('remove');
  return (
    <Card padding="sm" class="permission" role="group" aria-label="Permission">
      <p>
        {remove
          ? 'Delete'
          : step.text.startsWith('write')
            ? 'Create'
            : 'Change'}{' '}
        <code>{what}</code>?
      </p>
      {lines && <Diff lines={lines} />}
      <div class="row">
        <Button
          size="sm"
          variant={remove ? 'destructive' : undefined}
          onClick={() => answer(chat, 'yes')}
        >
          {remove ? 'Delete' : 'Allow'}
        </Button>
        <Button size="sm" variant="secondary" onClick={() => answer(chat, NO)}>
          No
        </Button>
      </div>
    </Card>
  );
};

/* ── X-ray ─────────────────────────────────────────────── */
type Picked = {chat: Chat; step: number; token: number};
const picked = signal<Picked | undefined>(undefined);
const show = (id: number) => spell(id).replace(/\n/g, '↵').replace(/^ +$/, '␣');
/** Every token is a button, but Tab stops at them once and the arrow keys do the rest. */
const arrows = (e: KeyboardEvent) => {
  const to = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
  if (!to) return;
  const all = [...(e.currentTarget as Element).querySelectorAll('button')];
  const at = all.indexOf(e.target as HTMLButtonElement);
  e.preventDefault();
  all[at + to]?.focus();
};
const Tokens = ({
  chat,
  steps,
  from,
}: {chat: Chat; steps: Step[]; from: number}) => (
  <div class="xray" role="group" aria-label="Tokens" onKeyDown={arrows}>
    {steps.map((s, i) => (
      <>
        <p>
          {s.tokens?.map(([id, p], t) => (
            <button
              tabIndex={i || t ? -1 : 0}
              class={marks[id] ? 'mark' : ''}
              data-picked={
                (picked.value?.step === from + i && picked.value.token === t) ||
                undefined
              }
              style={{'--unsure': 1 - p}}
              commandfor="token"
              command="toggle-popover"
              onClick={() => {
                picked.value = {chat, step: from + i, token: t};
              }}
            >
              {marks[id] === 'arg'
                ? '⇥'
                : marks[id] === 'run'
                  ? 'run ⏎'
                  : marks[id] || show(id)}
            </button>
          )) || s.text}
        </p>
        {s.out !== undefined && (
          <p class="read" aria-label="Result it read">
            {s.out}
          </p>
        )}
      </>
    ))}
  </div>
);
const percent = (p: number) =>
  p >= 0.995 ? '>99%' : p < 0.01 ? '<1%' : `${Math.round(p * 100)}%`;
export const TokenDetails = () => {
  const at = picked.value;
  const token = at?.chat.steps.value[at.step]?.tokens?.[at.token];
  return (
    <Popover id="token">
      <PopoverContent
        class="token"
        mobile="drawer"
        aria-label="What it could have been"
      >
        {token && (
          <div class="odds">
            <p>
              <code>{show(token[0])}</code> {percent(token[1])} sure
            </p>
            {token[3].length > 0 && (
              <p class="looked">
                <small>Looking at</small>{' '}
                {token[3].map((id) => (
                  <code>{show(id)}</code>
                ))}
              </p>
            )}
            {token[2].length > 0 ? (
              <>
                <small>Pick another, and it carries on from there:</small>
                <List role="group" aria-label="Other choices">
                  {token[2].map((other) => (
                    <Item
                      command="close"
                      commandfor="token"
                      onClick={() =>
                        branch(at!.chat, at!.step, at!.token, other)
                      }
                    >
                      <code>{show(other[0])}</code>
                      <Meter value={other[1]} aria-label="Chance" />
                      <small>{percent(other[1])}</small>
                    </Item>
                  ))}
                </List>
              </>
            ) : (
              <small>It saw no other choice.</small>
            )}
          </div>
        )}
      </PopoverContent>
    </Popover>
  );
};

/* ── Turns ─────────────────────────────────────────────── */
const Small = ({
  icon,
  label,
  onClick,
}: {icon: string; label: string; onClick: () => void}) => (
  <Tooltip title={label} side="bottom">
    <Button variant="ghost" size="icon" aria-label={label} onClick={onClick}>
      <Icon name={icon} />
    </Button>
  </Tooltip>
);
const edit = (chat: Chat, index: number) => {
  const {text, photo} = rewind(chat, index);
  chat.draft.value = text;
  chat.photo.value = photo;
  document.querySelector<HTMLElement>('.composer textarea')?.focus();
};
const Turn = ({
  chat,
  from,
  to,
  last,
}: {chat: Chat; from: number; to: number; last: boolean}) => {
  const [user, ...steps] = chat.steps.value.slice(from, to);
  const idle = chat.state.value === 'idle';
  const busy = last && !idle;
  const copy = async (text: string) => {
    await navigator.clipboard.writeText(text);
    toast.show('Copied');
  };
  const parts: preact.ComponentChildren[] = [];
  for (let i = 0; i < steps.length; ) {
    const s = steps[i];
    const [tool] = s.text.split('\t');
    if (s.kind === 'say') {
      parts.push(<Prose key={i} text={s.text} />);
      i++;
    } else if (s.kind === 'plan') {
      const items = s.text.split('\n');
      const at = steps.slice(i).filter((x) => x.kind === 'think').length - 1;
      parts.push(
        <Plan
          key={i}
          items={items}
          at={Math.max(0, at)}
          done={steps.at(-1)!.kind === 'say'}
          stopped={!busy}
        />,
      );
      i++;
    } else if (tool === 'ask' && s.kind === 'call') {
      parts.push(
        s.state === 'ask' ? (
          <Question key={i} chat={chat} step={s} />
        ) : (
          s.out && (
            <div key={i} class="answer">
              <small>{s.text.split('\t')[1]}</small>
              <p>{/^#/.test(s.out) ? <Code text={s.out} /> : s.out}</p>
            </div>
          )
        ),
      );
      i++;
    } else {
      let end = i;
      while (
        end < steps.length &&
        (steps[end].kind === 'think' ||
          (steps[end].kind === 'call' && !steps[end].text.startsWith('ask')))
      )
        end++;
      end = Math.max(end, i + 1);
      const group = steps.slice(i, end);
      parts.push(
        <Trace key={i} steps={group} busy={busy && end === steps.length} />,
      );
      const wait = group.at(-1)!;
      if (wait?.state === 'ask')
        parts.push(<Permission key={`p${i}`} chat={chat} step={wait} />);
      i = end;
    }
  }
  const made = steps.filter((s) => s.files && s.text !== 'undo').length;
  const end = steps.at(-1);
  const offer =
    last &&
    idle &&
    end?.kind === 'say' &&
    /(Shall I|Want me to|Should I) fix/.test(end.text);
  return (
    <section class="turn" aria-label={user.text}>
      <div class="said">
        <div class="actions">
          {user.undone && <Badge variant="secondary">Undone</Badge>}
          <Small icon="copy" label="Copy" onClick={() => copy(user.text)} />
          <Small
            icon="pencil"
            label="Edit from here"
            onClick={() => edit(chat, from)}
          />
        </div>
        <div class="user" data-undone={user.undone || undefined}>
          {user.photo && <img src={user.photo} alt="Attached" />}
          <p>{user.text}</p>
        </div>
      </div>
      {xray.value && steps.length ? (
        <Tokens chat={chat} steps={steps} from={from + 1} />
      ) : (
        parts
      )}
      {xray.value &&
        steps.some((s) => s.state === 'ask') &&
        (steps.at(-1)!.text.startsWith('ask') ? (
          <Question chat={chat} step={steps.at(-1)!} />
        ) : (
          <Permission chat={chat} step={steps.at(-1)!} />
        ))}
      {busy && !steps.length && <p class="thinking">Reading</p>}
      {!busy && end?.kind !== 'say' && <p class="thinking">Stopped</p>}
      {offer && (
        <div class="row">
          <Button
            size="sm"
            variant="secondary"
            onClick={() => send(chat, 'Yes, fix it')}
          >
            Yes, fix it
          </Button>
          <Button
            size="sm"
            variant="ghost"
            onClick={() => send(chat, 'No thanks')}
          >
            No thanks
          </Button>
        </div>
      )}
      {last && idle && end && (
        <div class="actions end">
          <Small
            icon="copy"
            label="Copy the reply"
            onClick={() => copy(end.text)}
          />
          <Small
            icon="rotate-cw"
            label="Try again"
            onClick={() => {
              const {text, photo} = rewind(chat, from);
              send(chat, text, photo);
            }}
          />
          <Small
            icon="git-fork"
            label="Carry on in a copy"
            onClick={() => {
              fork(chat);
              toast.show('This is a copy. The first chat stays as it was.');
            }}
          />
          {made > 0 && (
            <Button
              class="see"
              variant="outline"
              size="sm"
              onClick={() => {
                pane.value = 'app';
              }}
            >
              See it
            </Button>
          )}
        </div>
      )}
    </section>
  );
};

const ideas = [
  'The clock says 3:0. Can you fix it?',
  'Make it hibiscus tea and add a cat',
  'Use dark mode, call it Midnight Oil and add stars',
  'Review the app',
  'Surprise me',
];
export const Transcript = () => {
  const chat = current.value;
  const steps = chat.steps.value;
  const area = useRef<HTMLDivElement>(null);
  const starts = steps.flatMap((s, i) => (s.kind === 'user' ? [i] : []));
  const state = chat.state.value;
  const move = (selector: string, block: ScrollLogicalPosition) =>
    area.current?.querySelector(selector)?.scrollIntoView({
      block,
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 'auto'
        : 'smooth',
    });
  // A new message goes to the top, and the reply grows into the space under it.
  useLayoutEffect(() => {
    move('.turn:last-child', 'start');
  }, [chat, starts.length]);
  useLayoutEffect(() => {
    if (state === 'waiting')
      move('.turn:last-child > :is(.ask, .permission)', 'nearest');
  }, [state]);
  useLayoutEffect(() => {
    if (state === 'idle') move('.turn:last-child > .end', 'nearest');
  }, [state]);
  if (!starts.length)
    return (
      <div class="blank">
        <h1>What should we change?</h1>
        <p>
          This is a real agent, with a language model small enough to live in
          this page. All it knows is one small project, a tea timer, and it
          edits that project’s files for real.
        </p>
        <List role="group" aria-label="Things to try">
          {ideas.map((text) => (
            <Item onClick={() => send(chat, text)}>{text}</Item>
          ))}
        </List>
      </div>
    );
  return (
    <ScrollArea
      ref={area}
      class="transcript"
      role="region"
      aria-label="Conversation"
      tabIndex={0}
    >
      {starts.map((from, i) => (
        <Turn
          key={`${chat.id}/${from}`}
          chat={chat}
          from={from}
          to={starts[i + 1] ?? steps.length}
          last={i === starts.length - 1}
        />
      ))}
    </ScrollArea>
  );
};
