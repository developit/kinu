import {
  Button,
  Dialog,
  DialogContent,
  DialogTrigger,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
  Item,
} from 'kinu';

export function Demo() {
  return (
    <Dialog>
      <DialogTrigger>
        <Button>Open</Button>
      </DialogTrigger>
      <DialogContent>
        <DropdownMenu>
          <DropdownMenuTrigger>
            <Button>More</Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <Item>Rename</Item>
          </DropdownMenuContent>
        </DropdownMenu>
      </DialogContent>
    </Dialog>
  );
}
