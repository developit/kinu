import {
  Button,
  Dialog,
  DialogContent,
  Item,
  Kbd,
  List,
  Listbox,
  ListboxInput,
  ListboxList,
  Separator,
  Sidebar,
  Status,
  SwipeAction,
  SwipeItem,
  toast,
} from 'kinu';
import {add, chats, current, open, remove, type Chat} from '../run';
import {Icon} from './icon';
import {xray} from './transcript';
import {pane, tab} from './state';

const drop = (chat: Chat) => {
  const back = remove(chat);
  toast.show('Chat deleted', {
    action: (
      <Button size="sm" variant="secondary" onClick={back}>
        Undo
      </Button>
    ),
  });
};
const close = () => {
  const el = document.getElementById('chats') as HTMLDialogElement | null;
  if (el?.matches(':modal')) el.close();
};
const State = ({chat}: {chat: Chat}) => {
  const state = chat.state.value;
  if (state === 'working')
    return <Status pulse variant="info" role="img" aria-label="Working" />;
  if (state === 'waiting')
    return <Status variant="warning" role="img" aria-label="Waiting for you" />;
  return chat.seen.value ? null : (
    <Status variant="success" role="img" aria-label="New reply" />
  );
};
export const ChatList = () => (
  <Sidebar id="chats" class="chats" aria-label="Chats">
    <div>
      <Button
        variant="secondary"
        onClick={() => {
          add();
          close();
        }}
      >
        <Icon name="square-pen" />
        New chat
      </Button>
      <Button variant="ghost" commandfor="palette" command="show-modal">
        <Icon name="search" />
        Search<Kbd>⌘K</Kbd>
      </Button>
      <List role="group" aria-label="Chats">
        {chats.value.map((chat) => (
          <SwipeItem key={chat.id}>
            <Item
              selected={chat === current.value}
              aria-current={chat === current.value ? 'true' : undefined}
              onClick={() => {
                open(chat);
                pane.value = 'chat';
                close();
              }}
            >
              <span>{chat.title.value}</span>
              <State chat={chat} />
            </Item>
            <SwipeAction onClick={() => drop(chat)}>Delete</SwipeAction>
          </SwipeItem>
        ))}
      </List>
      <p>
        A model of 0.9 million weights, trained for this page. It runs on your
        device, and nothing you type leaves it.
      </p>
    </div>
  </Sidebar>
);

/** ⌘K: chats first, then the things you can do. */
export const Palette = () => {
  const act = (run: () => void) => ({
    commandfor: 'palette',
    command: 'close' as const,
    onClick: run,
  });
  return (
    <Dialog id="palette">
      <DialogContent aria-label="Search" class="palette">
        <Listbox>
          <ListboxInput
            aria-label="Search chats and commands"
            placeholder="Search chats and commands"
            autofocus
          />
          <ListboxList>
            {chats.value.map((chat) => (
              <Item key={chat.id} {...act(() => open(chat))}>
                <Icon name="message-square" />
                {chat.title.value}
              </Item>
            ))}
            <Separator />
            <Item
              {...act(() => {
                add();
              })}
            >
              <Icon name="square-pen" />
              New chat
            </Item>
            <Item
              {...act(() => {
                xray.value = !xray.value;
              })}
            >
              <Icon name="scan-eye" />
              {xray.value ? 'Turn off X-ray' : 'Turn on X-ray'}
            </Item>
            {(['preview', 'files', 'changes'] as const).map((t) => (
              <Item
                {...act(() => {
                  pane.value = 'app';
                  tab.value = t;
                })}
              >
                <Icon
                  name={
                    {
                      preview: 'app-window',
                      files: 'file-code',
                      changes: 'diff',
                    }[t]
                  }
                />
                Show {t === 'preview' ? 'the preview' : `the ${t}`}
              </Item>
            ))}
            <Item variant="destructive" {...act(() => drop(current.value))}>
              <Icon name="trash-2" />
              Delete this chat
            </Item>
          </ListboxList>
        </Listbox>
      </DialogContent>
    </Dialog>
  );
};
