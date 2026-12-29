# Spinner

Inline loading indicator for compact pending states.

## Usage

```tsx
import {Spinner} from 'kinu';

<Spinner role="img" aria-label="Loading" />
```

## API

### Spinner

Renders a `<span>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size?` | `'sm' \| 'lg'` | — | Size preset for the spinner. |
| `type?` | `'turn' \| 'concentric' \| 'ripple' \| 'light' \| 'radar' \| 'bubble' \| 'fold' \| 'circle' \| 'dots'` | — | Visual style preset for the spinner. |
| `variant?` | `'primary' \| 'secondary' \| 'destructive'` | — | Optional semantic color override. Defaults to inherited text color. |

## Notes

- Wraps a `<span>` and animates purely in CSS.
- Give it `role="img"` and an `aria-label`, or `aria-hidden` beside text that already says it.
- Keeps turning under `prefers-reduced-motion`, since a stopped spinner reads as a hang.
- Supports size="sm" and size="lg" attributes for dense or prominent loading states.

---

_Source: `src/components/spinner/index.tsx`_
