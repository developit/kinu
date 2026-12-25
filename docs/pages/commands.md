# Command attributes

Prefer a component's trigger and close pair. They share the root's generated ID. Set a stable ID on the root if you also need an external button. A command targets the element with that ID, without a leading hash.

```tsx
import {Button, Dialog, DialogClose, DialogContent, DialogTrigger} from 'kinu';

<>
  <Button command="show-modal" commandFor="help">Help</Button>
  <Dialog id="help">
    <DialogTrigger><Button>More help</Button></DialogTrigger>
    <DialogContent aria-label="Help">
      <p>Contact support from your account page.</p>
      <DialogClose><Button>Done</Button></DialogClose>
    </DialogContent>
  </Dialog>
</>
```

Use `show-modal` and `close` for dialogs. For Popover, DropdownMenu and native popovers use `show-popover`, `hide-popover` or `toggle-popover`.

Kinu installs a click fallback in components such as DialogTrigger when the browser lacks command support. Importing Button alone does not install that fallback. A custom command starts with `--` and dispatches a `command` event at the target. Read the event's command and source properties.

For a touch-friendly overlay, use Drawer or set `mobile="drawer"` on PopoverContent, DropdownMenuContent or ContextMenuContent. Keep the dialog's scrolling and snap styles intact for swipe dismissal.
