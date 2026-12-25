import {Button, Combobox, ComboboxInput, ComboboxList, Dialog, Item} from 'kinu';

export function Demo() {
  return (
    <Dialog>
      <Dialog.Trigger>
        <Button>Open</Button>
      </Dialog.Trigger>
      <Dialog.Content>
        <Combobox>
          <ComboboxInput aria-label="Fruit" />
          <ComboboxList>
            <Item>Apple</Item>
            <Item>Banana</Item>
          </ComboboxList>
        </Combobox>
      </Dialog.Content>
    </Dialog>
  );
}
