import {Button, Combobox, ComboboxInput, ComboboxList, Dialog, DialogContent, DialogTrigger, Item} from 'kinu';

export function Demo() {
  return (
    <Dialog>
      <DialogTrigger>
        <Button>Open</Button>
      </DialogTrigger>
      <DialogContent>
        <Combobox>
          <ComboboxInput aria-label="Fruit" />
          <ComboboxList>
            <Item>Apple</Item>
            <Item>Banana</Item>
          </ComboboxList>
        </Combobox>
      </DialogContent>
    </Dialog>
  );
}
