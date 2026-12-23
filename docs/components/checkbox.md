# Checkbox

Accessible checkbox input with custom visuals.

## Usage

```tsx
import {Checkbox} from 'kinu';

<Checkbox checked aria-label="Accept" />
```

## API

### `Checkbox` → `<input k="checkbox">`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `checked?` | `boolean` | — | Controls the checked state. |
| `data-state?` | `'indeterminate'` | — | Optional styling hook. Set the native indeterminate DOM property separately. |
| `onChange?` | `native input.onChange` | — | Change handler for the checkbox. |
| `disabled?` | `boolean` | — | Disable the checkbox. |
| `name?` | `string` | — | Input name used for form submissions. |
| `value?` | `native input.value` | — | Input value used for form submissions. |

## Notes

- Wraps `<input type="checkbox">` so forms just work.
- For a mixed checkbox, set the indeterminate property on the input and supply your own mixed-state styling.

---

_Source: `src/components/checkbox/index.tsx`_
