# Calendar

Styled wrapper around the native `<input type="date">` element.

## Usage

```tsx
import {Calendar} from 'kinu';

<Calendar aria-label="Calendar" />
```

## API

### `Calendar` → `<input k="calendar">`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value?` | `native input.value` | — | Current date value. |
| `onChange?` | `native input.onChange` | — | Change handler for date input. |
| `disabled?` | `boolean` | — | Disable the input. |
| `name?` | `string` | — | Input name used for form submissions. |

## Notes

- Forwards every standard input attribute, defaulting type to "date".
- Uses the browser's native date picker UI for accessibility and localisation.

---

_Source: `src/components/calendar/index.tsx`_
