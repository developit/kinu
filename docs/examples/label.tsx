import {Input, Label} from 'kinu';

export function Demo() {
  return (
    <div style={{display: 'grid', gap: '0.5rem', maxWidth: '20rem'}}>
      <Label htmlFor="label-demo">Email</Label>
      <Input id="label-demo" type="email" placeholder="you@example.com" />
    </div>
  );
}

export const code = `<Label htmlFor="email">Email</Label>
<Input id="email" type="email" />`;

export default {Demo, code};
