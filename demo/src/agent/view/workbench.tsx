import {
  Accordion,
  Badge,
  Button,
  Empty,
  List,
  Item,
  ScrollArea,
  Tab,
  TabList,
  TabPanel,
  Textarea,
  Tooltip,
  toast,
} from 'kinu';
import {useSignal} from '@preact/signals';
import {useEffect, useRef} from 'preact/hooks';
import {hljs} from '../../highlight';
import {changed, current} from '../run';
import {page, starter, type Files} from '../project';
import {live} from '../sandbox';
import {count, diff} from '../diff';
import {Diff} from './transcript';
import {Icon} from './icon';
import {tab} from './state';

/** The project itself. New styles slide in, and anything else starts it over. */
const Preview = () => {
  const frame = useRef<HTMLIFrameElement>(null);
  const shown = useRef<Files | null>(null);
  const error = useSignal('');
  const files = current.value.files.value;
  const reload = () => {
    error.value = '';
    frame.current!.srcdoc = page(files, live);
    shown.current = files;
  };
  useEffect(() => {
    const old = shown.current;
    if (
      old &&
      [...Object.keys(files), ...Object.keys(old)].every(
        (f) => f === 'style.css' || f.includes('.test.') || files[f] === old[f],
      )
    ) {
      frame.current!.contentWindow!.postMessage({css: files['style.css']}, '*');
      shown.current = files;
    } else reload();
  }, [files]);
  useEffect(() => {
    const hear = (e: MessageEvent) => {
      if (e.source === frame.current?.contentWindow && e.data.error)
        error.value = e.data.error;
    };
    addEventListener('message', hear);
    return () => removeEventListener('message', hear);
  }, []);
  return (
    <div class="preview">
      <iframe ref={frame} title="The tea timer" sandbox="allow-scripts" />
      {error.value && (
        <p class="error" role="alert">
          {error.value}
        </p>
      )}
      <div class="tools">
        <Tooltip title="Start over" side="top">
          <Button
            variant="secondary"
            size="icon"
            aria-label="Start over"
            onClick={reload}
          >
            <Icon name="rotate-cw" />
          </Button>
        </Tooltip>
        <Button
          variant="secondary"
          size="sm"
          onClick={() =>
            frame.current!.contentWindow!.postMessage({skip: true}, '*')
          }
        >
          Skip to the last 3 seconds
        </Button>
      </div>
    </div>
  );
};

const language = (name: string) =>
  name.endsWith('.css') ? 'css' : name.endsWith('.html') ? 'html' : 'js';
/** A text field laid over the same text in color. */
const Editor = ({name}: {name: string}) => {
  const {files} = current.value;
  const text = files.value[name];
  return (
    <ScrollArea class="editor hljs">
      <pre
        aria-hidden="true"
        dangerouslySetInnerHTML={{
          __html: `${hljs.highlight(text, {language: language(name)}).value}\n`,
        }}
      />
      <Textarea
        aria-label={name}
        spellcheck={false}
        autocapitalize="off"
        wrap="off"
        value={text}
        onInput={(e: Event) => {
          files.value = {
            ...files.value,
            [name]: (e.target as HTMLTextAreaElement).value,
          };
        }}
      />
    </ScrollArea>
  );
};
const FilesView = () => {
  const files = current.value.files.value;
  const open = useSignal('style.css');
  const name = open.value in files ? open.value : Object.keys(files)[0];
  return (
    <div class="files">
      <List role="group" aria-label="Files">
        {Object.keys(files).map((f) => (
          <Item
            selected={f === name}
            aria-current={f === name ? 'true' : undefined}
            onClick={() => {
              open.value = f;
            }}
          >
            {f}
            {files[f] !== starter[f] && (
              <small>{f in starter ? 'edited' : 'new'}</small>
            )}
          </Item>
        ))}
      </List>
      <Editor key={`${current.value.id}/${name}`} name={name} />
    </div>
  );
};

const Changes = () => {
  const {files} = current.value;
  const now = files.value;
  const put = (next: Files) => {
    files.value = next;
    toast.show('Put back the way it was');
  };
  if (!changed.value.length)
    return (
      <Empty>
        <h3>No changes yet</h3>
        <p>What the agent does to the project shows up here.</p>
      </Empty>
    );
  return (
    <ScrollArea class="changes">
      {changed.value.map((f) => {
        const lines = diff(starter[f], now[f], 2).filter(
          (l) => starter[f] !== undefined || l[0] === '+',
        );
        const [more, less] = count(lines);
        return (
          <Accordion key={f} open>
            <summary>
              <span>{f}</span>{' '}
              <small>
                <ins>+{more}</ins> <del>−{less}</del>
              </small>
            </summary>
            <Diff lines={lines} />
            <Button
              size="sm"
              variant="ghost"
              onClick={() => {
                const {[f]: _, ...rest} = now;
                put(f in starter ? {...now, [f]: starter[f]} : rest);
              }}
            >
              Undo this
            </Button>
          </Accordion>
        );
      })}
    </ScrollArea>
  );
};

export const Workbench = () => {
  const pick = (t: typeof tab.value) => ({
    'aria-selected': tab.value === t,
    onClick: () => {
      tab.value = t;
    },
  });
  return (
    <section class="workbench" aria-label="Project">
      <header>
        <TabList aria-label="Project">
          <Tab {...pick('preview')}>Preview</Tab>
          <Tab {...pick('files')}>Files</Tab>
          <Tab {...pick('changes')}>
            Changes
            {changed.value.length > 0 && (
              <Badge variant="secondary">{changed.value.length}</Badge>
            )}
          </Tab>
        </TabList>
      </header>
      {/* The preview stays put behind the other two, so that the timer keeps its time. */}
      <TabPanel hidden={tab.value !== 'preview'} aria-label="Preview">
        <Preview />
      </TabPanel>
      {tab.value === 'files' && (
        <TabPanel aria-label="Files">
          <FilesView />
        </TabPanel>
      )}
      {tab.value === 'changes' && (
        <TabPanel aria-label="Changes">
          <Changes />
        </TabPanel>
      )}
    </section>
  );
};
