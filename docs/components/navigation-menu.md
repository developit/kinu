# Navigation Menu

Composable navigation with list, item, and link helpers.

## Usage

```tsx
import {NavigationMenu, NavigationMenuItem, NavigationMenuLink, NavigationMenuList} from 'kinu';

<NavigationMenu>
  <NavigationMenuList>
    <NavigationMenuItem>
      <NavigationMenuLink href="/docs">Docs</NavigationMenuLink>
    </NavigationMenuItem>
  </NavigationMenuList>
</NavigationMenu>
```

## API

### NavigationMenu

Renders a `<nav>`.

### NavigationMenuList

Renders an `<ul>`.

### NavigationMenuItem

Renders a `<li>`.

### NavigationMenuLink

Renders an `<a>`.

## Notes

- Zero runtime state; rely on CSS for active styling.
- Ideal for top-level navigation bars.
- Left and Right move between links, and Down opens the menu of a link inside a `DropdownMenu`. Every link is still a Tab stop.

---

_Source: `src/components/navigation-menu/index.tsx`_
