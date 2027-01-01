# Field

Layout wrapper that groups a label, control, description, and error message.

## Usage

```tsx
import {Field, FieldDescription, Input, Label} from 'kinu';

<Field>
  <Label>Email <Input type="email" name="email" required /></Label>
  <FieldDescription>Use your work email.</FieldDescription>
</Field>
```

## API

### Field

Renders a `<div>`.

### FieldDescription

Renders a `<div>`.

### FieldError

Renders a `<div>`.

## Notes

- Nests the control inside `Label` so native `<label>` implicit association handles pairing — no `id`/`htmlFor` plumbing needed.
- Screen readers read `FieldDescription` with the control when it takes focus. To use something else, set `aria-describedby` on the control.
- The label turns destructive once a control in the field is `:user-invalid`, or has the `invalid` attribute (for server-side errors).
- `FieldError` stays hidden until then, and has `role="alert"` so assistive tech announces it when it appears. To show an error from your server, set `invalid` on the control.

---

_Source: `src/components/field/index.tsx`_
