---
"kinu": minor
---

**Breaking**

- `HoverCard` is removed. Use `<Popover interest>` with `PopoverTrigger` and `PopoverContent`, and a link or button as the trigger's child.
- Popover, DropdownMenu and Combobox need the Popover API: Chrome 114, Safari 17 or Firefox 125.
- `AlertDialog` no longer closes on an outside click. Escape still closes it.

**Overlays**

- Popover, DropdownMenu and Combobox open in the top layer, so an ancestor's `overflow` or `z-index` can't clip or cover them. Without CSS anchor positioning they are placed from the trigger's position, and stay there if the page scrolls.
- Dialog, Sheet, Drawer and Sidebar use native `closedby="any"`, with a JS fallback.
- Toasts appear above open modals.
- `mobile="drawer"` works again on Popover, DropdownMenu and ContextMenu.
- A Drawer, Sheet or Sidebar's shadow leaves with its panel instead of vanishing at the end, and the Drawer's grab handle is a thin, smooth pill.
- `--k-drawer-height` opens a drawer part way; flick up to expand it.
- Anchored overlays hide when their trigger scrolls out of view.
- On touch, a full-height drawer sets the browser's theme color while it covers the top of the screen. Set `--k-theme-color: initial` to opt out.
- Tooltips open on a long press on touch, not on a tap.

**Styling**

- `Select` has a themed drop-down where `appearance: base-select` is supported. Other browsers keep the native one.
- Corners are squircles where `corner-shape` is supported. `--k-radius` keeps its meaning. If you set `--k-corner-shape` yourself, also set `--k-corner-scale: 1`.
- Popovers, menus and toasts are translucent, except under `prefers-reduced-transparency`, `prefers-contrast` or `forced-colors`.
- `--k-scrim-alpha` and `--k-scrim-filter` style every modal backdrop. `--k-shadow-hsl` tints every shadow.
- `data-color-scheme="light"` sets `color-scheme: light`, so native controls no longer stay dark inside a light subtree.
- Menus and lists hide their scrollbars. Use `scrollable` to show a themed one.
- ScrollArea edges fade while there is more to scroll, and Carousel gets dots from `::scroll-marker`, where supported.
- The `virtual` attribute on List and Tree skips rendering off-screen rows with `content-visibility`.
