# Popover

Lightweight popover using native dialog with trigger/content primitives.

## Usage

```tsx
import {Button, Popover, PopoverClose, PopoverContent, PopoverTrigger} from 'kinu';

<Popover>
  <PopoverTrigger><Button>Details</Button></PopoverTrigger>
  <PopoverContent aria-label="Details">
    <p>More information</p>
    <PopoverClose><Button>Close</Button></PopoverClose>
  </PopoverContent>
</Popover>
```

## API

### Popover

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `id?` | `string` | — | Optional ID for the popover content. If not provided, one will be auto-generated. |
| `interest?` | `boolean` | — | Make it a hover card: open on interest — hover, keyboard focus, or a touch long-press on the trigger — instead of on click, and close when interest moves away. The trigger's child must be a link or a button (the elements that can be interest invokers), and the content renders as a `<div popover="hint">` rather than a `<dialog>`, so showing it never moves focus. Where Interest Invokers are unsupported, the content is revealed on `:hover` / `:focus-within` instead. |

### PopoverTrigger

Decorates its child. Pass a single element that accepts the forwarded props.

### PopoverContent

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `id?` | `string` | — | Override the auto-generated dialog ID. |
| `mobile?` | `'drawer'` | — | When set to `"drawer"`, renders as a bottom-sheet drawer on mobile (≤640px) while keeping popover behavior on larger screens. |

### PopoverClose

Decorates its child. Pass a single element that accepts the forwarded props.

## Notes

- Use PopoverTrigger and PopoverContent as named imports.
- Set `mobile="drawer"` on PopoverContent to render as a bottom-sheet drawer on small screens (≤640px). It takes `--k-drawer-height` for a detent and `--k-theme-color` for the browser chrome at full height, same as Drawer.
- For a hover card, add `interest`: `<Popover interest><PopoverTrigger><a href="/u/ada">@ada</a></PopoverTrigger><PopoverContent>…</PopoverContent></Popover>`. The trigger gets `interestfor` instead of a click command, so hover, keyboard focus or a touch long-press opens the content and leaving dismisses it. The trigger must be a link or a button. Content renders as `<div popover="hint">`, not a `<dialog>`, so it never takes focus. Interest Invokers ship in Chromium 142+; elsewhere CSS alone reveals the content on `:hover` / `:focus-within` (no touch long-press, and it is not in the top layer).

---

_Source: `src/components/popover/index.tsx`_
