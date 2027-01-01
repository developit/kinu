import {Field, FieldDescription, Input, Label} from 'kinu';
import {useState} from 'preact/hooks';

export function Demo() {
  const [hint, setHint] = useState(true);
  return (
    <>
      <Field>
        <Label>
          Email
          <Input onInput={() => setHint(!hint)} />
        </Label>
        {hint && <FieldDescription>Never shared.</FieldDescription>}
      </Field>
      <Field>
        <Label>
          Name
          <Input aria-describedby="mine" />
        </Label>
        <FieldDescription>Unused.</FieldDescription>
      </Field>
      <p id="mine">My own.</p>
    </>
  );
}
