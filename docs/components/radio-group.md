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

### RadioGroup

Renders a `<div>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `cards?` | `boolean` | — | Show each `<label>` as a card. |

### Radio

Renders an `<input>`.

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
- `cards` turns each `<label>` into a card. An element right after a label shows only while that choice is made. Checkboxes work too, in a `role="group"`.

---

_Source: `src/components/radio-group/index.tsx`_
