# Spinner

Inline loading indicator for compact pending states.

## Usage

```tsx
import {Spinner} from 'kinu';

<Spinner aria-label="Loading" />
```

## API

### `Spinner` → `<span k="spinner">`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size?` | `'sm' \| 'lg'` | — | Size preset for the spinner. |
| `type?` | `'turn' \| 'concentric' \| 'ripple' \| 'light' \| 'radar' \| 'bubble' \| 'fold' \| 'circle' \| 'dots'` | — | Visual style preset for the spinner. |
| `variant?` | `'primary' \| 'secondary' \| 'destructive'` | — | Optional semantic color override. Defaults to inherited text color. |

## Notes

- Wraps a `<span>` and animates purely in CSS.
- Supports size="sm" and size="lg" attributes for dense or prominent loading states.

---

_Source: `src/components/spinner/index.tsx`_
