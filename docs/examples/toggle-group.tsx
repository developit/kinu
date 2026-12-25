import {Toggle, ToggleGroup} from 'kinu';
import {useState} from 'preact/hooks';

export function Demo() {
  const [toggleGroup, setToggleGroup] = useState<string[]>([]);
  return (
    <ToggleGroup
      role="group"
      aria-label="Formatting"
      type="multiple"
      value={toggleGroup}
      onValueChange={setToggleGroup}
    >
      <Toggle value="bold">Bold</Toggle>
      <Toggle value="italic">Italic</Toggle>
      <Toggle value="underline">Underline</Toggle>
    </ToggleGroup>
  );
}

export const code = `<ToggleGroup>...</ToggleGroup>`;

export default {Demo, code};
