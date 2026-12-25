# Tooltip

CSS tooltip using the title attribute.

## Usage

```tsx
import {Button, Tooltip} from 'kinu';

<Tooltip title="Save changes" side="bottom"><Button>Save</Button></Tooltip>
```

## API

### Tooltip

Renders a `<span>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title?` | `string` | — | Tooltip text provided via the title attribute. |
| `side?` | `'left' \| 'right' \| 'top' \| 'bottom' \| null` | — | The direction the tooltip should open towards. |

## Notes

- Set side to top, right, bottom or left. Give the control its own accessible name.
- On touch, hold for 500ms to show the tooltip and lift to dismiss it.

---

_Source: `src/components/tooltip/index.tsx`_
