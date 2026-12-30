# Color Input

Styled color swatch input that opens the native OS color picker.

## Usage

```tsx
import {ColorInput} from 'kinu';

<ColorInput aria-label="Color" />
```

## API

### ColorInput

Renders an `<input>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value?` | `native input.value` | — | Current color value as a hex string (e.g. "#ff0000"). |
| `onChange?` | `native input.onChange` | — | Change handler for the color input. |
| `disabled?` | `boolean` | — | Disable the input. |
| `name?` | `string` | — | Input name used for form submissions. |
| `size?` | `InputSize` | 'md' | Size preset, as on Input. |
| `invalid?` | `boolean` | — | Marks the input as invalid for styling purposes. |

## Notes

- Sets type="color" for you and forwards all native input props.
- Pairs naturally with `Input` inside an `InputGroup` to show an editable hex value alongside the swatch.

---

_Source: `src/components/color-input/index.tsx`_
