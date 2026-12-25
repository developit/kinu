import {Button, Dialog, Item, Listbox, ListboxInput, ListboxList} from 'kinu';
import {useState} from 'preact/hooks';

const fruits = ['Apple', 'Banana', 'Cherry', 'Dragonfruit', 'Elderberry', 'Fig'];

export function Demo() {
  const [selected, setSelected] = useState<string | null>(null);
  return (
    <div style={{display: 'grid', gap: '1rem', justifyItems: 'start'}}>
      <Listbox style={{width: '16rem'}}>
        <ListboxInput aria-label="Search fruits" placeholder="Search fruits..." />
        <ListboxList>
          {fruits.map((fruit) => (
            <Item
              key={fruit}
              selected={selected === fruit}
              onClick={() => setSelected(fruit)}
            >
              {fruit}
            </Item>
          ))}
        </ListboxList>
      </Listbox>
      <Dialog>
        <Dialog.Trigger>
          <Button variant="outline">Open command palette</Button>
        </Dialog.Trigger>
        <Dialog.Content aria-label="Commands">
          <Listbox>
            <ListboxInput aria-label="Command" placeholder="Type a command…" />
            <ListboxList>
              <Item>Search docs</Item>
              <Item>Create new project</Item>
              <Item>Toggle theme</Item>
              <Item destructive>Delete workspace</Item>
            </ListboxList>
          </Listbox>
        </Dialog.Content>
      </Dialog>
    </div>
  );
}

export const code = `<Listbox>
  <ListboxInput aria-label="Search fruits" placeholder="Search fruits..." />
  <ListboxList>
    <Item selected={sel === 'Apple'} onClick={() => setSel('Apple')}>
      Apple
    </Item>
  </ListboxList>
</Listbox>

// Command palette
<Dialog>
  <Dialog.Trigger><Button>Commands</Button></Dialog.Trigger>
  <Dialog.Content aria-label="Commands">
    <Listbox>
      <ListboxInput aria-label="Command" placeholder="Type a command…" />
      <ListboxList>
        <Item onClick={toggleTheme}>Toggle theme</Item>
      </ListboxList>
    </Listbox>
  </Dialog.Content>
</Dialog>`;

export default {Demo, code};
