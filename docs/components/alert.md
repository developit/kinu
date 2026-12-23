# Alert

Inline status message with tone variants.

## Usage

```tsx
import {Alert} from 'kinu';

<Alert variant="info">Heads up!</Alert>
```

## API

### `Alert` → `<div k="alert">`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant?` | `'destructive' \| 'info' \| 'success' \| 'warning'` | 'default' | Visual style variant. |

## Notes

- Renders a `<div>` so you can include any markup you need.
- Supports `destructive`, `info`, `success`, and `warning` tone variants.

---

_Source: `src/components/alert/index.tsx`_
