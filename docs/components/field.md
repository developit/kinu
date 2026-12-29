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

### Field

Renders a `<div>`.

### Field.Label

Renders a `<label>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `htmlFor?` | `string` | — | ID of the form element this label describes. |

### Field.Description

Renders a `<div>`.

### Field.Error

Renders a `<div>`.

## Notes

- Nests the control inside `Field.Label` so native `<label>` implicit association handles pairing — no `id`/`htmlFor` plumbing needed.
- `Field.Label` is an alias of `Label`, so the regular label styles and props apply.
- The label turns destructive once a control in the field is `:user-invalid`, or has the `invalid` attribute (for server-side errors).
- `Field.Error` stays hidden until then, and has `role="alert"` so assistive tech announces it when it appears. To show an error from your server, set `invalid` on the control.

---

_Source: `src/components/field/index.tsx`_
