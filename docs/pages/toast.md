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

The container keeps at most four toasts visible at a time, staggers entrance animations, and removes items automatically after
the configured duration. Because the system runs entirely through DOM events, you can call `toast.show` from anywhere in your
application without prop drilling.

### Styling

Toast markup uses `[k="toast"]` attributes. Override them in your app to change layout or colors:

```css
[k="toast"] {
  background: hsl(var(--k-background));
  border: 1px solid hsl(var(--k-border));
}

[k="toast"][data-closing] {
  opacity: 0;
  transform: translateY(8px);
}
```

Animations rely on the `data-mounted` and `data-closing` attributes, so keep those selectors intact when customising.
