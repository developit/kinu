import {Button, Dialog, DropdownMenu, DropdownMenuContent, DropdownMenuTrigger, Item} from 'kinu';

export function Demo() {
  return (
    <Dialog>
      <Dialog.Trigger>
        <Button>Open</Button>
      </Dialog.Trigger>
      <Dialog.Content>
        <DropdownMenu>
          <DropdownMenuTrigger>
            <Button>More</Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <Item>Rename</Item>
          </DropdownMenuContent>
        </DropdownMenu>
      </Dialog.Content>
    </Dialog>
  );
}
