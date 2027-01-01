---
"kinu": minor
---

Menus, lists, trees, tabs and bars now share one arrow key handler. In `NavigationMenu`, Down opens a link's menu, and Left and Right go from an open menu to the next link, as in `Menubar`. Arrow keys respect `preventDefault()` in your own `keydown` handlers.
