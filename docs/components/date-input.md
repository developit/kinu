# Date Input

Styled date field that opens the native date picker.

## Usage

```tsx
import {DateInput} from 'kinu';

<DateInput />
```

## Exports

| Name | Description | Rendered HTML |
| --- | --- | --- |
| DateInput | Date input | `<input k="date-input">` |

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| value | `string \| number \| readonly string[] \| undefined` | — | Current date value. |
| onChange | `(event: Event) => void` | — | Change handler for date input. |
| disabled | `boolean` | — | Disable the input. |
| name | `string` | — | Input name used for form submissions. |

## Notes

- Sets type="date" for you and forwards all native input props.

---

_Source: `src/components/date-input/index.tsx`
