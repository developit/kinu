# Time Input

Styled time input that shares the same foundation as Date Input.

## Usage

```tsx
import {TimeInput} from 'kinu';

<TimeInput aria-label="Time" />
```

## API

### TimeInput

Renders an `<input>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value?` | `native input.value` | — | Current time value in HH:MM or HH:MM:SS format. |
| `onChange?` | `native input.onChange` | — | Change handler for time input. |
| `disabled?` | `boolean` | — | Disable the input. |
| `name?` | `string` | — | Input name used for form submissions. |
| `step?` | `number` | 60 | Granularity of the time value in seconds. Common values: 60 (1 min), 900 (15 min), 1800 (30 min). |
| `size?` | `InputSize` | 'md' | Size preset, as on Input. |
| `invalid?` | `boolean` | — | Marks the input as invalid for styling purposes. |

## Notes

- Sets type="time" for you and forwards all native input props.
- Use the step prop to constrain selectable intervals, e.g. step={1800} for 30-minute increments.

---

_Source: `src/components/time-input/index.tsx`_
