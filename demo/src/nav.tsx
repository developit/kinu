import type {ComponentChildren} from 'preact';
import {
  NavigationMenu,
  NavigationMenuList,
  NavigationMenuItem,
  NavigationMenuLink,
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  Item,
} from 'kinu';
import {ThemePicker} from './theme-picker.tsx';
import {KinuLogo} from './logo';

export function Nav({
  class: className,
  left,
  brand = true,
}: {
  class?: string;
  left?: ComponentChildren;
  brand?: boolean;
}) {
  return (
    <NavigationMenu class={className ?? 'home-nav'}>
      {left}
      {brand && (
        <a class="home-nav-brand" href="/">
          <KinuLogo size={20} />
        </a>
      )}
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuLink href="/">Home</NavigationMenuLink>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink href="/getting-started">
            Get&nbsp;Started
          </NavigationMenuLink>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink href="/docs">Docs</NavigationMenuLink>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <DropdownMenu>
            <DropdownMenuTrigger>
              <NavigationMenuLink href="#">Demos</NavigationMenuLink>
            </DropdownMenuTrigger>
            <DropdownMenuContent to="left">
              <Item href="/linear">
                Linear Demo
              </Item>
              <Item href="/chat">
                Agent Demo
              </Item>
              <Item href="/player">
                Music Demo
              </Item>
              <Item href="/dashboard">
                Dashboard Demo
              </Item>
            </DropdownMenuContent>
          </DropdownMenu>
        </NavigationMenuItem>
      </NavigationMenuList>
      <div class="nav-actions">
        <ThemePicker />
      </div>
    </NavigationMenu>
  );
}
