import {Button, Field, FieldDescription, FieldError, Input, Label} from 'kinu';

export function Demo() {
  return (
    <form
      style={{display: 'flex', flexDirection: 'column', gap: '1rem', maxWidth: '20rem'}}
      onSubmit={(e: Event) => e.preventDefault()}
    >
      <Field>
        <Label>
          Email
          <Input type="email" required placeholder="you@example.com" />
        </Label>
        <FieldDescription>We'll never share your email.</FieldDescription>
        <FieldError>Please enter a valid email address.</FieldError>
      </Field>
      <Field>
        <Label>
          Username
          <Input type="text" required minLength={3} placeholder="at least 3 chars" />
        </Label>
        <FieldDescription>Visible to other users.</FieldDescription>
      </Field>
      <Button type="submit">Save</Button>
    </form>
  );
}

export const code = `<Field>\n  <Label>\n    Email\n    <Input type="email" required />\n  </Label>\n  <FieldDescription>We'll never share it</FieldDescription>\n  <FieldError>Please enter a valid email</FieldError>\n</Field>`;

export default {Demo, code};
