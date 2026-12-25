# Field

Layout wrapper that groups a label, control, description, and error message.

## Usage

```tsx
import {Field} from 'kinu';

<Field>
  <Field.Label>
    Email
    <Input type="email" required />
  </Field.Label>
  <Field.Description>We'll never share it</Field.Description>
  <Field.Error>Please enter a valid email</Field.Error>
</Field>
```

## Exports

| Name | Description | Rendered HTML |
| --- | --- | --- |
| Field | Form field group | — |
| Field.Description | Supporting helper text | `<div k="field-description">` |
| Field.Error | Validation error message | `<div k="field-error">` |

## Notes

- Nests the control inside `Field.Label` so native `<label>` implicit association handles pairing — no `id`/`htmlFor` plumbing needed.
- `Field.Label` is an alias of `Label`, so the regular label styles and props apply.
- The label turns destructive once a control in the field is `:user-invalid`, or has the `invalid` attribute (for server-side errors).
- `Field.Error` stays hidden until then, and has `role="alert"` so assistive tech announces it when it appears. To show an error from your server, set `invalid` on the control.

---

_Source: `src/components/field/index.tsx`
