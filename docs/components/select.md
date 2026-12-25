# Select

Native select with option children.

## Usage

```tsx
import {Select} from 'kinu';

<Select aria-label="Quantity">
  <option>One</option>
</Select>
```

## API

### Select

Renders a `<select>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value?` | `native select.value` | — | Current selected value. |
| `onChange?` | `native select.onChange` | — | Change handler for controlled selects. |
| `disabled?` | `boolean` | — | Disable the select input. |
| `multiple?` | `boolean` | — | Native multiple selection toggle. |
| `size?` | `number` | — | Number of visible options when using native size. |

## Notes

- Leverages the platform picker on touch devices; where `appearance: base-select` is supported, Kinu themes the picker, opens it with the selected option over the control and uses large rows on phones.
- Supports native multiple and size attributes.

---

_Source: `src/components/select/index.tsx`_
