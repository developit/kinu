# Menubar

Horizontal command bar composed of styled buttons.

## Usage

```tsx
import {Menubar, MenubarItem} from 'kinu';

<Menubar>
  <MenubarItem>File</MenubarItem>
</Menubar>
```

## API

### Menubar

Renders a `<nav>`.

### MenubarItem

Renders a `<button>`.

## Notes

- Put a `DropdownMenu` around an item to give it a menu.
- Left and Right move between items, and with a menu open they open the next one. Down opens an item’s menu, and Escape closes it. The bar is one Tab stop.

---

_Source: `src/components/menubar/index.tsx`_
