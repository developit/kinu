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

Renders a `<span>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `id?` | `string` | — | Optional ID for the popover content. If not provided, one will be auto-generated. |

### PopoverTrigger

Decorates its child. Pass a single element that accepts the forwarded props.

### PopoverContent

Renders a `<dialog>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `id?` | `string` | — | Override the auto-generated dialog ID. |
| `mobile?` | `'drawer'` | — | When set to `"drawer"`, renders as a bottom-sheet drawer on mobile (≤640px) while keeping popover behavior on larger screens. |

### PopoverClose

Decorates its child. Pass a single element that accepts the forwarded props.

## Notes

- Use PopoverTrigger and PopoverContent as named imports.
- Set `mobile="drawer"` on PopoverContent to render as a bottom-sheet drawer on small screens (≤640px).
- Stays declarative thanks to the commands polyfill.

---

_Source: `src/components/popover/index.tsx`_
