import {Button, Dialog, DialogContent, DialogTrigger, Item, Listbox, ListboxInput, ListboxList} from 'kinu';
import {useState} from 'preact/hooks';

export function Demo() {
  const [ran, setRan] = useState('');
  return (
    <Dialog>
      <DialogTrigger><Button>Open</Button></DialogTrigger>
      <DialogContent aria-label="Commands">
        <Listbox>
          <ListboxInput aria-label="Command" />
          <ListboxList>
            {['One', 'Two', 'Three'].map((t) => <Item key={t} onClick={() => setRan(t)}>{t}</Item>)}
          </ListboxList>
        </Listbox>
        <output>{ran}</output>
      </DialogContent>
    </Dialog>
  );
}
