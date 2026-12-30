# Split

Two panes with a divider you can drag or move with the arrow keys.

## Usage

```tsx
import {Split, SplitHandle} from 'kinu';

<Split style={{height: '16rem'}}>
  <aside>Files</aside>
  <SplitHandle aria-label="Resize files" defaultValue={20} onChange={(e) => localStorage.setItem('split', e.currentTarget.value)} />
  <main>Editor</main>
</Split>
```

## API

### Split

Renders a `<div>`.

### SplitHandle

Renders an `<input>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `defaultValue?` | `number \| string` | 50 | Where the divider starts, and where a double-click returns it: 0 is the first pane at its smallest, 100 the second. |
| `value?` | `native input.value` | — | Position from 0 to 100, for controlled usage. |
| `onInput?` | `native input.onInput` | — | Called as the divider moves. |
| `onChange?` | `native input.onChange` | — | Called when a move ends. Save the position here. |
| `ref?` | `Ref<HTMLInputElement>` | — |  |

## Notes

- SplitHandle is a native range input laid over the panes, so it also takes `name`, `disabled` and `ref`. Double-click returns it to `defaultValue`.
- Set `--k-split-start` and `--k-split-end` on Split to the least width each pane keeps (10rem by default). Position 0 to 100 covers the space between those limits, so a saved position fits any window.
- Give Split a height. The panes sit side by side; put one Split inside another for more than two.
- Leave out the handle and one pane, and the other fills the space.
- For server rendering, also set `--k-split` on Split to the starting position, so the panes don't move when the page loads.

---

_Source: `src/components/split/index.tsx`_
