# Toast

Import both toast helpers from `kinu`.

- `ToastContainer` — a component you render once near the root to host toast elements.
- `toast.show(content, options)` — a helper that dispatches a global event to display a toast.

```tsx
import {ToastContainer, toast} from 'kinu';

export function App() {
  return (
    <>
      <ToastContainer />
      <button onClick={() => toast.show('Settings saved')}>Save</button>
    </>
  );
}
```

`toast.show` accepts an optional options object. The title, icon and action accept Preact children. Duration is in milliseconds and defaults to 3000.

```tsx
import {toast} from 'kinu';

toast.show('File uploaded', {
  title: 'Success',
  icon: '✅',
  action: <a href="/files">View files</a>,
  duration: 4000
});
```

### Work in progress

`toast.show` returns an id. Show another toast with that `id` to replace the first where it stands, and use
`duration: Infinity` to keep one until you do. `toast.hide(id)` dismisses it early.

```tsx
import {Spinner, toast} from 'kinu';

async function upload(body: File) {
  const id = toast.show('Uploading…', {icon: <Spinner size="sm" />, duration: Infinity});
  try {
    await fetch('/files', {method: 'POST', body});
    toast.show('Uploaded', {id});
  } catch {
    toast.show('Try again in a moment.', {id, title: 'Not uploaded'});
  }
}
```

### Behavior

The container keeps at most four toasts visible at a time, staggers entrance animations, and removes items automatically after
the configured duration. Hovering the toasts pauses their timers. Because the system runs entirely through DOM events, you can call `toast.show` from anywhere in your
application without prop drilling.

### Styling

Use CSS to customize toast layout and colors.

```css
[k="toast"] {
  background: hsl(var(--k-background));
  border: 1px solid hsl(var(--k-border));
}

@keyframes k-toast-exit {
  to {
    opacity: 0;
    transform: translateY(8px);
  }
}
```

CSS times each toast. `@starting-style` brings it in, and the `k-toast-exit` animation, delayed by `duration`, takes it out. The toast is removed when that animation ends, so replace its keyframes to restyle the exit, but don't set `animation: none`.
