# Toggle

ARIA-pressed aware button for on/off interactions.

## Usage

```tsx
import {Toggle} from 'kinu';

<Toggle pressed>Bold</Toggle>
```

## API

### `Toggle` → `<button k="toggle">`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size?` | `'sm' \| 'md' \| 'lg'` | 'md' | Size preset for the toggle. |
| `pressed?` | `boolean` | — | Controls the pressed state and maps to `aria-pressed` on the DOM element. |
| `onClick?` | `native button.onClick` | — | Click handler for toggling state. |
| `disabled?` | `boolean` | — | Disable the toggle. |

## Notes

- Wraps `<button>` so keyboard support comes for free.
- Use the `pressed` prop for state; it maps to `aria-pressed` on the DOM.

---

_Source: `src/components/toggle/index.tsx`_
