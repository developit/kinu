import {
  Button,
  Chip,
  ChipButton,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
  Item,
  List,
  ProgressRing,
  Separator,
  Textarea,
  Tooltip,
  toast,
} from 'kinu';
import {useSignal} from '@preact/signals';
import {useRef} from 'preact/hooks';
import {add, askFirst, current, send, stop, used} from '../run';
import {xray} from './transcript';
import {Icon} from './icon';

const commands: [
  name: string,
  what: string,
  icon: string,
  run: string | (() => void),
][] = [
  ['review', 'Three helpers look it over', 'list-checks', 'Review the app'],
  ['test', 'Run the tests', 'flask-conical', 'Run the tests'],
  ['undo', 'Go back one message', 'undo-2', 'Undo that'],
  ['surprise', 'Add something', 'sparkles', 'Surprise me'],
  [
    'xray',
    'See every token it picks',
    'scan-eye',
    () => {
      xray.value = !xray.value;
    },
  ],
  [
    'new',
    'Start another chat',
    'square-pen',
    () => {
      add();
    },
  ],
];

export const Composer = () => {
  const chat = current.value;
  const {draft, photo, queue} = chat;
  const state = chat.state.value;
  const at = useSignal(0);
  const field = useRef<HTMLTextAreaElement>(null);
  const file = useRef<HTMLInputElement>(null);
  const typed = /^\/(\w*)$/.exec(draft.value)?.[1];
  const offered =
    typed === undefined
      ? []
      : commands.filter(([name]) => name.startsWith(typed));
  const choose = ([, , , run]: (typeof commands)[number]) => {
    draft.value = '';
    if (typeof run === 'string') send(chat, run);
    else run();
  };
  const submit = () => {
    if (offered.length) return choose(offered[at.value % offered.length]);
    const text =
      draft.value.trim() ||
      (photo.value ? 'Make the tea match this photo' : '');
    if (!text) return;
    send(chat, text, photo.value);
    draft.value = '';
    photo.value = undefined;
  };
  const attach = (files?: FileList | null) => {
    const image = [...(files || [])].find((f) => f.type.startsWith('image/'));
    if (image) {
      photo.value = URL.createObjectURL(image);
      field.current?.focus();
    } else if (files?.length) toast.show('It can only look at pictures.');
  };
  const keys = (e: KeyboardEvent) => {
    if (e.isComposing) return;
    const step = e.key === 'ArrowDown' ? 1 : e.key === 'ArrowUp' ? -1 : 0;
    if (offered.length && step) {
      e.preventDefault();
      at.value = (at.value + step + offered.length) % offered.length;
    } else if (offered.length && e.key === 'Escape') draft.value = '';
    else if (e.key === 'Escape') stop(chat);
    else if (
      e.key === 'ArrowUp' &&
      !draft.value &&
      state === 'idle' &&
      chat.steps.value.length
    ) {
      // As in a shell.
      e.preventDefault();
      draft.value = chat.steps.value.findLast((s) => s.kind === 'user')!.text;
    } else if (
      e.key === 'Enter' &&
      !e.shiftKey &&
      !(matchMedia('(pointer: coarse)').matches && draft.value.includes('\n'))
    ) {
      e.preventDefault();
      submit();
    }
  };
  return (
    <form
      class="composer"
      onSubmit={(e) => {
        e.preventDefault();
        submit();
      }}
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => {
        e.preventDefault();
        attach(e.dataTransfer?.files);
      }}
    >
      {offered.length > 0 && (
        <List id="commands" role="listbox" aria-label="Commands">
          {offered.map((c, i) => (
            <Item
              role="option"
              id={`command-${i}`}
              tabIndex={-1}
              selected={i === at.value % offered.length}
              aria-selected={i === at.value % offered.length}
              onClick={() => choose(c)}
            >
              <Icon name={c[2]} />
              <span>
                /{c[0]} <small>{c[1]}</small>
              </span>
            </Item>
          ))}
        </List>
      )}
      {queue.value.length > 0 && (
        <ul class="queue" aria-label="Up next">
          {queue.value.map(({text}, i) => (
            <li>
              <Icon name="corner-down-right" />
              <span>{text}</span>
              <Button
                variant="ghost"
                size="icon"
                type="button"
                aria-label={`Remove “${text}”`}
                onClick={() => {
                  queue.value = queue.value.toSpliced(i, 1);
                }}
              >
                <Icon name="x" />
              </Button>
            </li>
          ))}
        </ul>
      )}
      {photo.value && (
        <Chip>
          <img src={photo.value} alt="" />
          Photo
          <ChipButton
            type="button"
            aria-label="Remove the photo"
            onClick={() => {
              photo.value = undefined;
            }}
          >
            ×
          </ChipButton>
        </Chip>
      )}
      <Textarea
        ref={field}
        autosize
        rows={1}
        aria-label="Message"
        placeholder={
          state === 'idle' ? 'Ask for a change, or type /' : 'Up next…'
        }
        value={draft.value}
        aria-controls={offered.length ? 'commands' : undefined}
        aria-activedescendant={
          offered.length ? `command-${at.value % offered.length}` : undefined
        }
        onInput={(e: Event) => {
          draft.value = (e.target as HTMLTextAreaElement).value;
          at.value = 0;
        }}
        onKeyDown={keys}
        onPaste={(e: ClipboardEvent) => attach(e.clipboardData?.files)}
      />
      <div class="row">
        <input
          ref={file}
          type="file"
          accept="image/*"
          hidden
          onChange={(e) => {
            attach(e.currentTarget.files);
            e.currentTarget.value = '';
          }}
        />
        <DropdownMenu>
          <DropdownMenuTrigger>
            <Button type="button" variant="ghost" size="icon" aria-label="Add">
              <Icon name="plus" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent aria-label="Add" mobile="drawer">
            <Item onClick={() => file.current!.click()}>
              <Icon name="image" />
              Photo to match
            </Item>
            <Separator />
            {commands.map((c) => (
              <Item onClick={() => choose(c)}>
                <Icon name={c[2]} />
                {c[1]}
              </Item>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
        <DropdownMenu>
          <DropdownMenuTrigger>
            <Button type="button" variant="ghost" size="sm">
              <Icon name={askFirst.value ? 'hand' : 'zap'} />
              {askFirst.value ? 'Ask first' : 'Just do it'}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent aria-label="Permission" mobile="drawer">
            <Item
              role="menuitemradio"
              aria-checked={!askFirst.value}
              onClick={() => {
                askFirst.value = false;
              }}
            >
              <Icon name="zap" />
              <span>
                Just do it<small>Only asks before it deletes a file</small>
              </span>
            </Item>
            <Item
              role="menuitemradio"
              aria-checked={askFirst.value}
              onClick={() => {
                askFirst.value = true;
              }}
            >
              <Icon name="hand" />
              <span>
                Ask first<small>Shows you every change before it’s made</small>
              </span>
            </Item>
          </DropdownMenuContent>
        </DropdownMenu>
        <span class="gap" />
        {used.value > 0 && (
          <Tooltip title={`${used.value} of 1,024 tokens in use`} side="top">
            <ProgressRing
              size="sm"
              value={used.value}
              max={1024}
              aria-label="Memory in use"
            />
          </Tooltip>
        )}
        {state !== 'idle' && !draft.value.trim() ? (
          <Button
            type="button"
            variant="secondary"
            size="icon"
            aria-label="Stop"
            onClick={() => stop(chat)}
          >
            <Icon name="square" />
          </Button>
        ) : (
          <Button
            type="submit"
            size="icon"
            aria-label={state === 'idle' ? 'Send' : 'Send next'}
            disabled={!draft.value.trim() && !photo.value}
          >
            <Icon name="arrow-up" />
          </Button>
        )}
      </div>
    </form>
  );
};
