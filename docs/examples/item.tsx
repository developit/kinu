import {Item, List} from 'kinu';
import {useState} from 'preact/hooks';

export function Demo() {
  const [selected, setSelected] = useState<string | null>(null);
  return (
    <List role="group" aria-label="Items" style={{width: '14rem'}}>
      <Item selected={selected === 'a'} onClick={() => setSelected('a')}>Default</Item>
      <Item selected={selected === 'b'} onClick={() => setSelected('b')} shortcut="⌘K">With shortcut</Item>
      <Item href="/docs">Link item</Item>
      <Item variant="destructive">Destructive</Item>
      <Item disabled>Disabled</Item>
    </List>
  );
}

export const code = `<Item selected>Default</Item>
<Item shortcut="⌘K">With shortcut</Item>
<Item href="/docs">Link item</Item>
<Item variant="destructive">Destructive</Item>`;

export default {Demo, code};
