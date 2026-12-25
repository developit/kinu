# Command attributes

Prefer a component's trigger and close pair. They share the root's generated ID. Set a stable ID on the root if you also need an external button. A command targets the element with that ID, without a leading hash.

```tsx
import {Button, Dialog} from 'kinu';

<>
  <Button command="show-modal" commandFor="help">Help</Button>
  <Dialog id="help">
    <Dialog.Trigger><Button>More help</Button></Dialog.Trigger>
    <Dialog.Content aria-label="Help">
      <p>Contact support from your account page.</p>
      <Dialog.Close><Button>Done</Button></Dialog.Close>
    </Dialog.Content>
  </Dialog>
</>
```

Use `show-modal` and `close` for dialogs. For native popovers use `show-popover`, `hide-popover` or `toggle-popover`. Kinu's Popover component uses a dialog internally, so use its own PopoverTrigger instead.

Kinu installs a click fallback in components such as Dialog.Trigger when the browser lacks command support. Importing Button alone does not install that fallback. A custom command starts with `--` and dispatches a `command` event at the target. Read the event's command and source properties.

For a touch-friendly overlay, use Drawer or set `mobile="drawer"` on PopoverContent, DropdownMenuContent or ContextMenuContent. Keep the dialog's scrolling and snap styles intact for swipe dismissal.
