---
"kinu": minor
---

**Submenus.** Nest a `DropdownMenu` inside a dropdown or context menu, with an `Item` as its trigger. On desktop it opens beside the item, flipping to stay on screen, where before it opened inside the parent and was cut off by it. Picking an item closes every level, Enter or Right opens one, and Escape or Left closes it and returns to the item. Arrow keys now reach submenu triggers and skip disabled and filtered-out items.

**Large menus on phones.** At 640px and under, dropdown and context menus open over what was tapped, with 44px rows and a rounder panel, and stay inside the viewport. A submenu covers the item that opened it while its parent dims; give its content an `aria-label` to get a title row that goes back. `mobile="drawer"` still gives a bottom sheet, and `data-kinu-density` still controls row height.

Items with `aria-checked="true"` show a checkmark, and a `<small>` inside an item becomes a second line.

`Select` opens with the selected option over the control where customizable selects are supported, on phones and desktop, for up to 64 options.
