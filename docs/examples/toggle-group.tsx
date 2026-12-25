import {Toggle, ToggleGroup} from 'kinu';

export function Demo() {
  return (
    <ToggleGroup aria-label="Alignment">
      <Toggle value="left" pressed>Left</Toggle>
      <Toggle value="center">Center</Toggle>
      <Toggle value="right">Right</Toggle>
    </ToggleGroup>
  );
}

export const code = `<ToggleGroup>
  <Toggle value="left" pressed>Left</Toggle>
  <Toggle value="center">Center</Toggle>
</ToggleGroup>`;

export default {Demo, code};
