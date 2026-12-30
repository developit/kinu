import {
  DropdownMenu,
  DropdownMenuContent,
  Item,
  DropdownMenuTrigger,
  Menubar,
  MenubarItem,
  Separator,
  toast,
} from 'kinu';

function logText(e: MouseEvent | string) {
  const text =
    e instanceof Event ? (e.currentTarget as HTMLElement).textContent! : e;
  const title = e instanceof Event ? 'Selected item:' : 'Value:';
  toast.show(text, {title});
}

export function Demo() {
  return (
    <Menubar>
      <DropdownMenu>
        <DropdownMenuTrigger>
          <MenubarItem>File</MenubarItem>
        </DropdownMenuTrigger>
        <DropdownMenuContent aria-label="File">
          <Item onClick={logText}>Open</Item>
          <Item onClick={logText}>Save</Item>
          <Item onClick={logText}>Save As...</Item>
          <Separator />
          <Item onClick={logText}>Close</Item>
        </DropdownMenuContent>
      </DropdownMenu>
      <DropdownMenu>
        <DropdownMenuTrigger>
          <MenubarItem>Edit</MenubarItem>
        </DropdownMenuTrigger>
        <DropdownMenuContent aria-label="Edit">
          <Item onClick={logText}>Cut</Item>
          <Item onClick={logText}>Copy</Item>
          <Item onClick={logText}>Paste</Item>
          <Item onClick={logText}>
            Paste without formatting
          </Item>
        </DropdownMenuContent>
      </DropdownMenu>
      <DropdownMenu>
        <DropdownMenuTrigger>
          <MenubarItem>View</MenubarItem>
        </DropdownMenuTrigger>
        <DropdownMenuContent aria-label="View">
          <Item onClick={logText}>Explorer</Item>
          <Item onClick={logText}>Search</Item>
          <Item onClick={logText}>Source Control</Item>
          <Item onClick={logText}>Run</Item>
          <Item onClick={logText}>Extensions</Item>
        </DropdownMenuContent>
      </DropdownMenu>
    </Menubar>
  );
}

export const code = `<Menubar>...</Menubar>`;

export default {Demo, code};
