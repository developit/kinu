# Date Picker

Styled date input that shares the same foundation as Calendar.

## Usage

```tsx
import {DatePicker} from 'kinu';

<DatePicker aria-label="Date" />
```

## API

### `DatePicker` → `<input k="date-picker">`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value?` | `native input.value` | — | Current date value. |
| `onChange?` | `native input.onChange` | — | Change handler for date input. |
| `disabled?` | `boolean` | — | Disable the input. |
| `name?` | `string` | — | Input name used for form submissions. |

## Notes

- Sets type="date" for you and forwards all native input props.
- Pairs nicely with popovers if you need a custom calendar shell.

---

_Source: `src/components/date-picker/index.tsx`_
