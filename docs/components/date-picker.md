# Date Picker

A calendar on the page for picking one date or a range. For a form field, use Date Input.

## Usage

```tsx
import {DatePicker} from 'kinu';

<DatePicker role="group" aria-label="Delivery" min="2027-01-04" max="2027-06-30" name="delivery" />
```

## API

### DatePicker

Renders an `<abbr>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `min` | `string` | — | The first day to show, as `YYYY-MM-DD`. |
| `max` | `string` | — | The last day to show, as `YYYY-MM-DD`. |
| `name?` | `string` | — | Name used for form submissions. A range submits two values. |
| `disabled?` | `(day: string) => boolean` | — | Says which days can't be picked. |
| `value?` | `string` | — | The picked day as `YYYY-MM-DD`. An array picks a range: empty, with its start, or with its start and end. |
| `onChange?` | `(value: string) => void` | — | Called with the new value, of the same type as `value`. |
| `ref?` | `Ref<HTMLDivElement>` | — |  |

## Notes

- Every day is a native radio, or a checkbox when `value` is an array, so forms and validation see them. All the months sit in one scroller, which is why `min` and `max` are required.
- Arrow keys move by day and by week and skip disabled days. Space picks. Tab stops once.
- Opens scrolled to the picked day in Chrome. Other browsers open at `min`.
- Set `--k-week-start: 1` in CSS to start weeks on Monday. Month and day names follow the browser language.

---

_Source: `src/components/date-picker/index.tsx`_
