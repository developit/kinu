# Radio Group

Container that styles a set of native radio inputs.

## Usage

```tsx
import {Radio, RadioGroup} from 'kinu';

<RadioGroup>
  <label><Radio name="plan" value="basic" /> Basic</label>
  <label><Radio name="plan" value="pro" /> Pro</label>
</RadioGroup>
```

## API

### `RadioGroup` → `<div k="radio-group">`

### `Radio` → `<input k="radio">`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `checked?` | `boolean` | — | Controls the checked state. |
| `name?` | `string` | — | Radio group name. |
| `value?` | `native input.value` | — | Radio value used for form submissions. |
| `onChange?` | `native input.onChange` | — | Change handler for the radio. |
| `disabled?` | `boolean` | — | Disable the radio input. |

## Notes

- Radio renders an `<input type="radio">` so browser form behavior stays intact.
- Use the native name/value model or controlled props to manage selection.

---

_Source: `src/components/radio-group/index.tsx`_
