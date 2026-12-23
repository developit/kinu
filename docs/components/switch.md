# Switch

Accessible toggle switch built from a checkbox input.

## Usage

```tsx
import {Switch} from 'kinu';

<Switch aria-label="Notifications" />
```

## API

### `Switch` → `<input k="switch">`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `checked?` | `boolean` | — | Controls the checked state. |
| `onChange?` | `native input.onChange` | — | Change handler for the switch. |
| `disabled?` | `boolean` | — | Disable the switch. |
| `name?` | `string` | — | Input name used for form submissions. |
| `value?` | `native input.value` | — | Input value used for form submissions. |

## Notes

- It is just a checkbox under the hood so forms stay in sync.
- Use aria-label or pair with `<Label>` for accessible naming.

---

_Source: `src/components/switch/index.tsx`_
