import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
  Item,
  Menubar,
  MenubarItem,
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  toast,
} from 'kinu';

export function Demo() {
  return (
    <>
      <button type="button">Before</button>
      {(['ltr', 'rtl'] as const).map((dir) => (
        <div key={dir} dir={dir}>
          <Menubar aria-label={dir}>
            <DropdownMenu>
              <DropdownMenuTrigger>
                <MenubarItem>File</MenubarItem>
              </DropdownMenuTrigger>
              <DropdownMenuContent aria-label="File">
                <Item disabled>New</Item>
                <Item>Open</Item>
                <DropdownMenu>
                  <DropdownMenuTrigger>
                    <Item>Share</Item>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent aria-label="Share">
                    <Item>Copy link</Item>
                  </DropdownMenuContent>
                </DropdownMenu>
              </DropdownMenuContent>
            </DropdownMenu>
            <MenubarItem disabled>Edit</MenubarItem>
            <DropdownMenu>
              <DropdownMenuTrigger>
                <MenubarItem>View</MenubarItem>
              </DropdownMenuTrigger>
              <DropdownMenuContent aria-label="View">
                <Item>Zoom</Item>
              </DropdownMenuContent>
            </DropdownMenu>
            <MenubarItem onClick={() => toast.show('Help')}>Help</MenubarItem>
            <input aria-label="Search" defaultValue="ab" />
          </Menubar>
        </div>
      ))}
      <NavigationMenu aria-label="Main">
        <NavigationMenuList>
          <NavigationMenuItem>
            <NavigationMenuLink href="#home">Home</NavigationMenuLink>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <DropdownMenu>
              <DropdownMenuTrigger>
                <NavigationMenuLink href="#">Demos</NavigationMenuLink>
              </DropdownMenuTrigger>
              <DropdownMenuContent aria-label="Demos">
                <Item href="#chat">Chat</Item>
              </DropdownMenuContent>
            </DropdownMenu>
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>
    </>
  );
}
