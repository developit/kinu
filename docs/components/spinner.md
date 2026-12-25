# Spinner

Inline loading indicator for compact pending states.

## Usage

```tsx
import {Spinner} from 'kinu';

<Spinner role="img" aria-label="Loading" />
```

## Exports

| Name | Description | Rendered HTML |
| --- | --- | --- |
| Spinner | Loading animation | `<span k="spinner">` |

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| size | `SpinnerSize` | — | Size preset for the spinner. |
| type | `SpinnerType` | — | Visual style preset for the spinner. |
| variant | `SpinnerVariant` | — | Optional semantic color override. Defaults to inherited text color. |

## Notes

- Wraps a <span> and animates purely in CSS.
- Give it `role="img"` and an `aria-label`, or `aria-hidden` beside text that already says it.
- Keeps turning under `prefers-reduced-motion`, since a stopped spinner reads as a hang.
- Supports size="sm" and size="lg" attributes for dense or prominent loading states.

---

_Source: `src/components/spinner/index.tsx`
