import {Label, Switch} from 'kinu';
import {useState} from 'preact/hooks';

export function Demo() {
  const [enabled, setEnabled] = useState(false);
  return (
    <Label style={{display: 'flex', alignItems: 'center', gap: '0.5rem'}}>
      <Switch
        checked={enabled}
        onInput={(e) => setEnabled((e.target as HTMLInputElement).checked)}
      />
      Notifications
    </Label>
  );
}

export const code = `<Label>
  <Switch /> Notifications
</Label>`;

export default {Demo, code};
