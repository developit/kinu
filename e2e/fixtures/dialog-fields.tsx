import {
  Dialog,
  DialogContent,
  DialogTrigger,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
  Input,
  Item,
  List,
  Radio,
  RadioGroup,
  Select,
  Textarea,
} from 'kinu';

export function Demo() {
  return (
    <>
      {['Fields', 'Fields and list'].map((name) => (
        <Dialog key={name}>
          <DialogTrigger>
            <button type="button">{name}</button>
          </DialogTrigger>
          <DialogContent aria-label={name}>
            <Textarea aria-label="Notes" defaultValue={'a\nb'} />
            <Input type="number" aria-label="Count" defaultValue="5" />
            <RadioGroup aria-label="Size">
              <Radio name={name} aria-label="Small" defaultChecked />
              <Radio name={name} aria-label="Large" />
            </RadioGroup>
            <Select aria-label="Color">
              <option>Red</option>
              <option>Blue</option>
            </Select>
            {name !== 'Fields' && (
              <List aria-label="Files">
                <Item>One</Item>
                <Item>Two</Item>
              </List>
            )}
          </DialogContent>
        </Dialog>
      ))}
      <DropdownMenu>
        <DropdownMenuTrigger>
          <button type="button">Menu</button>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <Input aria-label="Search" />
          <Item>Apple</Item>
          <Item>Banana</Item>
        </DropdownMenuContent>
      </DropdownMenu>
    </>
  );
}
