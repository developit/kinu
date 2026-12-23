# Field

Layout wrapper that groups a label, control, description, and error message.

## Usage

```tsx
import {Field, Input} from 'kinu';

<Field>
  <Field.Label>Email <Input type="email" name="email" aria-describedby="hint" required /></Field.Label>
  <Field.Description id="hint">Use your work email.</Field.Description>
</Field>
```

## API

### `Field` → `<div k="field">`

### `Field.Label` → `<label k="label">`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `htmlFor?` | `string` | — | ID of the form element this label describes. |

### `Field.Description` → `<div k="field-description">`

### `Field.Error` → `<div k="field-error">`

## Notes

- Nests the control inside `Field.Label` so native `<label>` implicit association handles pairing — no `id`/`htmlFor` plumbing needed.
- `Field.Label` is an alias of `Label`, so the regular label styles and props apply.
- `:has(:user-invalid)` turns the label destructive when any descendant control fails validation.
- `Field.Error` renders with `role="alert"` so assistive tech announces it when shown. Render it only while an error exists.

---

_Source: `src/components/field/index.tsx`_
