---
"kinu": patch
---

Fix swipe-to-dismiss on `<Drawer>` leaving an invisible modal open on touch devices. `Drawer` never installed the shared swipe helper, so unless another swipe-capable component (Sheet, Popover, DropdownMenu, ContextMenu, Sidebar) was on the page, swiping the drawer away scrolled it onto its transparent spacer without closing the dialog, leaving the page inert until the next tap.
