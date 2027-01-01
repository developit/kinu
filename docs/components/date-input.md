# Date Input

Styled date field that opens the native date picker.

## Usage

```tsx
import {DateInput} from 'kinu';

<DateInput aria-label="Date" />
```

## API

### DateInput

Renders an `<input>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value?` | `native input.value` | — | Current date value. |
| `onChange?` | `native input.onChange` | — | Change handler for date input. |
| `disabled?` | `boolean` | — | Disable the input. |
| `name?` | `string` | — | Input name used for form submissions. |
| `size?` | `InputSize` | 'md' | Size preset, as on Input. |
| `invalid?` | `boolean` | — | Marks the input as invalid for styling purposes. |

## Notes

- Sets type="date" for you and forwards all native input props.

---

_Source: `src/components/date-input/index.tsx`_
