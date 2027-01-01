import '../agent/style.css';
import {
  Button,
  ItemField,
  Popover,
  PopoverContent,
  PopoverTrigger,
  Radio,
  RadioGroup,
  Label,
  SidebarTrigger,
  Slider,
  Split,
  SplitHandle,
  Switch,
  Tab,
  TabList,
  ToastContainer,
  Toggle,
} from 'kinu';
import {useEffect} from 'preact/hooks';
import {Nav} from '../nav';
import {
  current,
  engine,
  heat,
  readable,
  speed,
  start,
  used,
} from '../agent/run';
import {check, chrome, prepare} from '../agent/chrome';
import {ChatList, Palette} from '../agent/view/chats';
import {Composer} from '../agent/view/composer';
import {Icon} from '../agent/view/icon';
import {TokenDetails, Transcript, xray} from '../agent/view/transcript';
import {Workbench} from '../agent/view/workbench';
import {pane, tab} from '../agent/view/state';

const ModelMenu = () => (
  <Popover>
    <PopoverTrigger>
      <Button variant="ghost" size="sm">
        {engine.value === 'leaf' ? 'Leaf' : 'Gemini Nano'}
        <Icon name="chevron-down" />
      </Button>
    </PopoverTrigger>
    <PopoverContent aria-label="Model" mobile="drawer">
      <div class="model">
        <RadioGroup cards role="radiogroup" aria-label="Model">
          <Label>
            <Radio
              name="engine"
              checked={engine.value === 'leaf'}
              onChange={() => {
                engine.value = 'leaf';
              }}
            />
            <span>
              Leaf
              <small>
                0.9M weights, half a megabyte, and it only knows tea timers
              </small>
            </span>
          </Label>
          <Label>
            <Radio
              name="engine"
              checked={engine.value === 'chrome'}
              disabled={chrome.value !== 'available'}
              onChange={() => {
                engine.value = 'chrome';
              }}
            />
            <span>
              Gemini Nano
              <small>
                {chrome.value === 'available'
                  ? 'The one built into your browser'
                  : chrome.value.endsWith('%')
                    ? `Downloading, ${chrome.value}`
                    : chrome.value === 'unavailable'
                      ? 'Needs Chrome on a recent computer'
                      : 'Chrome can download it, a few gigabytes'}
              </small>
            </span>
          </Label>
        </RadioGroup>
        {chrome.value.startsWith('download') && (
          <Button
            size="sm"
            variant="secondary"
            onClick={() => prepare().catch(check)}
          >
            Download Gemini Nano
          </Button>
        )}
        {engine.value === 'leaf' && (
          <>
            <ItemField>
              <span>
                Heat
                <small>
                  {heat.value < 0.3
                    ? 'Always the safe choice'
                    : heat.value < 1
                      ? 'A little variety'
                      : heat.value < 1.5
                        ? 'Takes chances'
                        : 'Babbles'}
                </small>
              </span>
              <Slider
                aria-label="Heat"
                min={0}
                max={2}
                step={0.1}
                value={heat.value}
                onInput={(e: Event) => {
                  heat.value = +(e.target as HTMLInputElement).value;
                }}
              />
            </ItemField>
            <ItemField>
              <span>
                Reading speed<small>Or as fast as it can go</small>
              </span>
              <Switch
                checked={readable.value}
                onChange={(e: Event) => {
                  readable.value = (e.target as HTMLInputElement).checked;
                }}
              />
            </ItemField>
            {speed.value > 0 && (
              <p>
                {Math.round(speed.value).toLocaleString('en')} tokens a second
                on this device, {used.value} in use
              </p>
            )}
          </>
        )}
      </div>
    </PopoverContent>
  </Popover>
);

export default function Chat() {
  const chat = current.value;
  const state = chat.state.value;
  useEffect(() => {
    start();
    check();
    const keys = (e: KeyboardEvent) => {
      if (e.key !== 'k' || !(e.metaKey || e.ctrlKey)) return;
      const palette = document.getElementById('palette') as HTMLDialogElement;
      e.preventDefault();
      if (palette.open) palette.close();
      else palette.showModal();
    };
    addEventListener('keydown', keys);
    return () => removeEventListener('keydown', keys);
  }, []);
  return (
    <div class="agent-page">
      <Nav
        left={
          <SidebarTrigger
            commandFor="chats"
            class="demo-sidebar-trigger"
            aria-label="Chats"
          >
            <Icon name="panel-left" />
          </SidebarTrigger>
        }
      />
      <div class="agent" data-pane={pane.value}>
        <ChatList />
        <div class="halves">
          <Split style={{'--k-split-start': '22rem', '--k-split-end': '20rem'}}>
            <main class="chat" aria-label="Chat">
              <header>
                <h2>{chat.title.value}</h2>
                <Toggle
                  size="sm"
                  pressed={xray.value}
                  aria-pressed={xray.value}
                  onClick={() => {
                    xray.value = !xray.value;
                  }}
                >
                  <Icon name="scan-eye" />
                  X-ray
                </Toggle>
                <ModelMenu />
              </header>
              <Transcript />
              <Composer />
              <span role="status" class="unseen">
                {state === 'idle'
                  ? chat.steps.value.length
                    ? 'Done'
                    : ''
                  : state === 'working'
                    ? 'Working'
                    : 'Waiting for you'}
              </span>
            </main>
            <SplitHandle aria-label="Resize the chat" defaultValue={45} />
            <Workbench />
          </Split>
        </div>
        <TabList class="panes" aria-label="Show">
          <Tab
            aria-selected={pane.value === 'chat'}
            onClick={() => {
              pane.value = 'chat';
            }}
          >
            Chat
          </Tab>
          {(['preview', 'files', 'changes'] as const).map((t) => (
            <Tab
              aria-selected={pane.value === 'app' && tab.value === t}
              onClick={() => {
                pane.value = 'app';
                tab.value = t;
              }}
            >
              {t[0].toUpperCase() + t.slice(1)}
            </Tab>
          ))}
        </TabList>
      </div>
      <Palette />
      <TokenDetails />
      <ToastContainer />
    </div>
  );
}
