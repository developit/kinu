import {Combobox, ComboboxInput, ComboboxList, Item} from 'kinu';

export function Demo() {
  return (
    <Combobox>
      <ComboboxInput aria-label="Fruit" placeholder="Pick a fruit" />
      <ComboboxList aria-label="Fruits">
        <Item>Apple</Item>
        <Item>Banana</Item>
        <Item>Orange</Item>
      </ComboboxList>
    </Combobox>
  );
}

export const code = `<Combobox>...</Combobox>`;

export default {Demo, code};
