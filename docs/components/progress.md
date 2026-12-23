# Progress

Styled progress meter with determinate and indeterminate states.

## Usage

```tsx
import {Progress} from 'kinu';

<Progress aria-label="Upload" value={60} max={100} />
```

## API

### `Progress` → `<progress k="progress">`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value?` | `number` | — | Current progress value. |
| `max?` | `number` | — | Maximum progress value. |
| `data-state?` | `'indeterminate'` | — | Optional styling hook. Omit value for native indeterminate semantics. |

## Notes

- Wraps the native `<progress>` element for semantics.
- Omit value for an indeterminate progress bar.

---

_Source: `src/components/progress/index.tsx`_
