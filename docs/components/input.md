# Input

Text input with size and invalid states handled in CSS.

## Usage

```tsx
import {Input} from 'kinu';

<Input aria-label="Email" placeholder="Email" type="email" />
```

## API

### `Input` → `<input k="input">`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size?` | `'sm' \| 'lg'` | 'md' | Size preset for the input field. |
| `invalid?` | `boolean` | — | Marks the input as invalid for styling purposes. |
| `value?` | `native input.value` | — | Input value. |
| `type?` | `native input.type` | — | Input type attribute. |
| `placeholder?` | `string` | — | Placeholder text for the input. |
| `onInput?` | `native input.onInput` | — | Change handler for controlled inputs. |
| `onBlur?` | `native input.onBlur` | — | Blur handler. |
| `onFocus?` | `native input.onFocus` | — | Focus handler. |
| `disabled?` | `boolean` | — | Disables interactions and applies disabled styling. |
| `name?` | `string` | — | Input name attribute used for form submissions. |

## Notes

- Wraps the native `<input>` element so forms behave as expected.
- Supports size="sm" and size="lg" for compact or spacious layouts.

---

_Source: `src/components/input/index.tsx`_
