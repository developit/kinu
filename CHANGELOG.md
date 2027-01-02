# kinu

## 0.6.0

### Minor Changes

- f546ab7: `<Accordion peek busy>` with a `Timeline` shows the steps of an agent or a job as they roll by, then folds them away. `TimelineEntry` takes a `state`: `next`, `busy`, `done`, `failed` or `stopped`. `Table` can be `pinned` and `selectable`, and draws sort arrows from `aria-sort`. `FileInput` has a `dropzone`, and `RadioGroup` has `cards`. No JavaScript added.
- 3ae7a98: Arrow keys work in `Tree`: Up and Down move between rows, Right opens a group, and Left closes it or goes out. `TabList` is one Tab stop, on the selected tab. A control in a `Field` is described by its `FieldDescription`, with no ids to wire up.
- 80e3b7a: Menus, lists, trees, tabs and bars now share one arrow key handler. In `NavigationMenu`, Down opens a link's menu, and Left and Right go from an open menu to the next link, as in `Menubar`. Arrow keys respect `preventDefault()` in your own `keydown` handlers.

### Patch Changes

- 3ef1690: Fix Up and Down doing nothing in a text area, number field, radio or select inside a dialog on pages that also have a menu, list or combobox.

## 0.5.1

### Patch Changes

- 430c9d4: Dragging a `Split` no longer restyles everything inside its panes, and an iframe in a pane no longer takes the pointer. Swiping up or down on the divider scrolls the page, as on `Slider`. `--k-split` is no longer inherited, so set it on `Split` itself.

## 0.5.0

### Minor Changes

- 98fef29: Left and Right move along a **Menubar** or **NavigationMenu**, and **Tabs** now wrap from the last tab to the first. In a Menubar, Down opens an item's menu, Left and Right switch between open menus, and Tab leaves the bar in one step. Pointing at a MenubarItem that has no menu, while another item's menu is open, no longer clicks it.
- 892e0ac: **Breaking:** Toasts no longer set `data-mounted` and `data-closing`. CSS times them: style the entrance with `@starting-style`, and the exit by replacing the `k-toast-exit` keyframes.
- 65e5e4f: **Breaking:** `AspectRatio` is removed. Use the CSS `aspect-ratio` property.
- 6182415: **Breaking:** `Resizable` is removed. Use `Split` and `SplitHandle`, or the CSS `resize` property with `overflow: auto`.
- 8651825: **Breaking:** `size="md"` is gone from Button and Toggle. Leave `size` out for the default.
- 7395d50: **Breaking:** `virtual` is gone from List and Tree. Set `content-visibility: auto` and `contain-intrinsic-size` on long lists yourself.
- 0b55278: **Breaking:** every part has one flat name, so `Dialog.Trigger` is now `DialogTrigger`, `Field.Error` is `FieldError`, `Chip.Button` is `ChipButton`, and so on for AlertDialog, Avatar, Combobox, Drawer, Item, Listbox, Sheet, Timeline and Tree. Use `Item` in place of `List.Item`, `DropdownMenuItem`, `ContextMenuItem`, `ComboboxOption` and `ListboxOption`, and `Label` in place of `Field.Label`. An app no longer pays for parts it doesn't use.
- 795e7cd: **Breaking:** `<Item destructive>` is now `<Item variant="destructive">`, like Button, Badge, Alert and Chip.
- ceac278: `Separator` renders an `<hr>`, so screen readers announce it.
- 7f22901: **Breaking:** `BreadcrumbList`, `BreadcrumbItem`, `BreadcrumbLink`, `PaginationList`, `PaginationItem` and `PaginationLink` are removed. Put plain `<ol>`, `<li>`, `<a>` and `<button>` elements inside `Breadcrumb` and `Pagination`.
- 5edfe8c: Add `Split` and `SplitHandle`: two panes with a divider you can drag or move with the arrow keys. They replace `Resizable`.
- 6068460: Add `SwipeItem` and `SwipeAction`: a row you swipe sideways to act on.
- 3e19e76: `toast.show()` returns an id. Pass `id` to replace a toast in place, `duration: Infinity` to keep it, and call `toast.hide(id)` to dismiss it. Hovering toasts pauses their timers.

## 0.4.0

### Minor Changes

- 36ecc30: Accessibility fixes across the library.

  - **Chip** renders a `<span>` unless it has `onClick` or is a trigger, and **Chip.Button** is a real `<button>`, so removing a chip works from the keyboard. **Breaking:** a chip can no longer have both.
  - **Tabs** set their own roles, and arrow keys move between them.
  - **Combobox** and **Listbox** announce the highlighted option to screen readers, and a `selected` **Item** is announced as current.
  - **List** can be reached with Tab, **Toggle** announces its unpressed state, and toasts are announced.
  - **Focus** is a visible ring everywhere, replacing the button's faint glow and colour-only focus on menu items.
  - **Colours**: the status, destructive and muted tokens reach 4.5:1 in light and dark. Success and warning fills now carry dark text, and `--k-destructive-text` colours destructive text, borders and marks.
  - **Breaking: Field.Error** stays hidden until a control in its field fails validation or has the `invalid` attribute. To show an error from your server, set `invalid` on the control. Checkbox, Select and Textarea show an invalid state.
  - Forced colors, increased contrast and reduced motion now cover every component.

- 8df30c1: Importing one component now adds only that component's JS. Gzipped, `Button` drops from 3,879 B in 0.3.0 to 142 B, `Dialog` from 4,067 B to 1,042 B, and `SidebarTrigger` from 3,884 B to 361 B. The whole library is still about 5.9 kB. The stylesheet grows from 12.5 kB to about 16.3 kB.
- 45828f4: Name form fields `*Input`: `DatePicker`, `TimePicker`, `ColorPicker` and `FileUpload` are now `DateInput`, `TimeInput`, `ColorInput` and `FileInput`, and their `k` attributes change to match. Remove `Calendar`, which was only a second date field; use `DateInput`.
- 30363cc: **Submenus.** Nest a `DropdownMenu` inside a dropdown or context menu, with an `Item` as its trigger. On desktop it opens beside the item, flipping to stay on screen, where before it opened inside the parent and was cut off by it. Picking an item closes every level, Enter or Right opens one, and Escape or Left closes it and returns to the item. Arrow keys now reach submenu triggers and skip disabled and filtered-out items.

  **Large menus on phones.** At 640px and under, dropdown and context menus open over what was tapped, with 44px rows and a rounder panel, and stay inside the viewport. A submenu covers the item that opened it while its parent dims; give its content an `aria-label` to get a title row that goes back. `mobile="drawer"` still gives a bottom sheet, and `data-kinu-density` still controls row height.

  Items with `aria-checked="true"` show a checkmark, and a `<small>` inside an item becomes a second line.

  `Select` opens with the selected option over the control where customizable selects are supported, on phones and desktop, for up to 64 options.

- a8ee759: **Breaking**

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

- d2dd548: Support Preact 11. The peer dependency is now `preact@^10.26.8 || ^11.0.0`, and Kinu no longer installs a global `options` hook.

  On Preact 11, `ref` on a component reaches its DOM element. **On Preact 10 it no longer does:** it resolves to the component instance, like any Preact 10 function component. Everything else still works on Preact 10.

### Patch Changes

- dbe40c9: `autosize` on Textarea, `sticky` on Table and a number as `ratio` on AspectRatio are now typed. The Select arrow and Skeleton shimmer fit dark mode.
- 5f96e53: Fix swipe-to-dismiss on `<Drawer>` leaving an invisible modal open on touch devices. `Drawer` never installed the shared swipe helper, so unless another swipe-capable component (Sheet, Popover, DropdownMenu, ContextMenu, Sidebar) was on the page, swiping the drawer away scrolled it onto its transparent spacer without closing the dialog, leaving the page inert until the next tap.
- c1970da: Default button elements to `type="button"` to prevent unintended form submissions
- 7486c5d: Fix bugs found by new browser tests: Escape closes a Combobox's list, and only the list when it's in a Dialog; arrow keys and Enter work in a Combobox or Listbox inside a Dialog; pointing along a Menubar with a menu open switches menus again; a hidden Sidebar's links are no longer in the tab order; Tab, Tree.Item, MenubarItem and SidebarTrigger no longer submit a form around them.
- 1725051: `Slider` now fills correctly when `min` isn't 0, when `value` changes from outside, and before hydration.

## 0.3.0

### Minor Changes

- 0277cb5: Theming: kinu's default tokens now live in a `@layer tokens` cascade layer, and
  control sizing moves behind density tokens.

  **Token layering.** Every `--k-*` default in `variables.css` is declared inside
  `@layer tokens`. Unlayered rules beat layered ones regardless of specificity, so
  overriding kinu no longer needs specificity tricks or `!important` — a plain
  `:root { --k-primary: … }` in your own stylesheet wins on its own, as does a
  `[data-theme="…"] { --k-* }` block. Existing overrides keep working; the
  escalation some of them use is now unnecessary.

  **Density.** Row and control sizing is token-driven (`--k-row-*`,
  `--k-control-*`) rather than hard-coded, so buttons, inputs, selects, textareas,
  toggles, tabs and menu rows resize as a coordinated set. Pick a ramp with
  `<html data-kinu-density="sm|md|lg">`.

  The default is adaptive, which changes sizing on touch and narrow viewports:
  under `(pointer: coarse), (max-width: 640px)` kinu applies the `lg` ramp
  automatically, so controls are taller than in previous releases (36px → 40px
  baseline, 14px → 15px text, 16px → 18px icons). Setting `data-kinu-density` to
  any value — including an empty one — opts out and restores fixed sizing.

  **Focus appearance.** Two tokens now drive focus across every input-like
  component: `--k-focus-ring` (the `:focus-visible` box-shadow) and
  `--k-focus-border` (its border colour). Input, textarea, select, switch, radio,
  otp, toggle, color-picker and the input-group wrapper all honour them, so one
  pair of values restyles the set. Components with deliberately bespoke focus
  treatment — button, slider thumb, tab, chip, tree, listbox — keep their own
  rules. `--k-focus-border` defaults to the resting border colour, so the default
  focus appearance is unchanged.

  **Bundled themes.** Themes now ship as their own stylesheets under a
  `kinu/themes/*.css` subpath, so you can pull one in next to the base CSS:

  ```js
  import "kinu/style.css";
  import "kinu/themes/claw.css";
  ```

  Then set `data-theme` on the root element — `<html data-theme="claw">` — to
  activate it. Importing a theme without setting the attribute costs you nothing
  but the bytes; the stylesheet only declares `[data-theme="…"]` rules.

  The first bundled theme is `claw`, a monochromatic Claude Code-style design
  system, which doubles as the worked example for what these hooks can do.

- 541eae6: More theming hooks: a radius scale, elevation tokens, and tokens for the
  handful of values that previously meant re-authoring an awkward selector.

  **Radius scale.** `--k-radius-1` through `--k-radius-4` express a four-step ramp
  as offsets from the `--k-radius` anchor, tightest to loosest, with step 3 being
  `--k-radius` itself. Components that hard-coded `calc(var(--k-radius) - 2px)`
  now reference a step, so moving `--k-radius` shifts the whole set coherently
  while any individual step stays re-pinnable (`--k-radius-1: 0`) without
  disturbing the others. Computed values are unchanged.

  **Elevation.** `--k-shadow-1` (resting), `--k-shadow-2` (floating) and
  `--k-shadow-3` (modal) replace per-component shadow literals, so three values
  retune every elevated surface at once.

  This normalizes the scale, which changes default appearance. Dropdowns, menus
  and comboboxes previously carried a heavier shadow than modal dialogs did.
  Surfaces now stack in the order you would expect: cards below popovers, menus
  and hover-cards, which sit below dialogs, sheets and drawers. In practice
  dialogs and sheets read noticeably deeper than before and dropdowns lighter.
  Setting the three tokens restores any previous look.

  **Surface tokens.** `--k-font-mono` (shared by `kbd` and prose `code`),
  `--k-tab-indicator-bg`, `--k-avatar-font-size`, `--k-scrollbar-size` /
  `--k-scrollbar-thumb` / `--k-scrollbar-thumb-hover`, and `--k-selection-bg`.
  These cover the cases where restyling previously meant reproducing a
  pseudo-element, some anchor-positioning machinery, or an internal sizing trick —
  set a value instead of a selector. The segmented tab indicator can now be
  recoloured without re-authoring its `::before` and the `@supports` fallback that
  backs it, and avatar initials take a plain `font-size`: the em-multiplier the
  initials are built on stays internal, so a px value can no longer be fed through
  it and blow the glyph up.

  Text selection inside kinu components is now tinted from `--k-selection-bg`.
  Like the scrollbar styling, the rule is scoped to kinu elements and their
  contents, so selection elsewhere on your page keeps the browser's colour. Set
  `--k-selection-bg` to `Highlight` to opt kinu's own components back out.

### Patch Changes

- 77563ce: Fix two defects in the generated type declarations that made valid usage fail to compile.

  - **Multi-tag components dropped every prop their tags didn't share.** `Item` and `Button` pick their element from their
    props — an `<a>` when given an `href`, a `<button>` otherwise — so the factory computed `Omit<Button | Anchor, …>`.
    `Omit` doesn't distribute over a union and `keyof (A | B)` is only the keys `A` and `B` have in common, so the result
    kept just the shared props: `target` and `rel` (anchor) and `disabled` (button) were silently missing, and the emitted
    type disagreed with the hand-written `ItemProps`/`ButtonProps`. The tag's props are now omitted per-member and
    intersected after, so every tag's props survive.
  - **`ref` was uninhabitable.** Each component's `ref` was intersected with a second, bogus `ref?: HTMLElement`, which no
    value can satisfy — a correctly-typed ref was rejected along with everything else. A ref callback was rejected for a
    second reason: `ref`'s callback type was a union of two signatures, and TypeScript won't contextually type a parameter
    against a union, so `ref={el => …}` also raised an implicit `any` under `strict`. Ref callbacks are now a single
    bivariant signature, so `el` is inferred and cleanup-returning callbacks still typecheck.

  `ItemProps` and `ButtonProps` are now built from the same `SimpleComponentProps` helper the components themselves use, so
  the documented type and the component's real signature can no longer drift apart. A type-level regression test
  (`src/__tests__/prop-types.test-d.tsx`) pins both defects down at build time.

  Adds `ItemElement` and `ButtonElement` (`HTMLButtonElement | HTMLAnchorElement`) so a ref to a polymorphic component can
  be annotated without spelling out the union: `useRef<ItemElement>(null)`.

- a5b73fd: Fix ref forwarding, which only worked in the narrowest case.

  `ref` now reaches the DOM element for every component that renders one, and follows Preact's own attach/detach semantics.
  Four separate defects are fixed:

  - **Hand-written components never forwarded `ref` at all.** `AspectRatio`, `Avatar`, and the `Content`/`Trigger`/`Close`
    parts of `Dialog`, `Drawer`, `Sheet`, `Popover`, `DropdownMenu` and `ContextMenu`, plus `CarouselPrevious`/`CarouselNext`/
    `CarouselContent`, were plain function components. Preact assigned `ref.current` the internal Preact `Component` instance,
    so refs appeared to work but never yielded a DOM node.
  - **Components with `defaultProps` or an internal ref froze the first ref they saw.** The proxy was bound once per instance,
    so a ref that arrived on a later render, or was swapped for another, was ignored forever.
  - **Those components also never detached.** The proxy always returned a cleanup function, which opts a ref into Preact's
    cleanup protocol and suppresses the `null` call — object refs kept pointing at removed DOM nodes and callback refs were
    never called with `null`.
  - **Ref callbacks returning a non-function value could throw on unmount.** A cleanup is now only run when one was actually
    returned.

  `forwardRef` no longer wraps: it tags a component so `ref` arrives as a normal prop, which is both smaller and one less
  function call per render. `CarouselContent` now forwards the rest of its props to the underlying element as its type always
  promised. `Dialog.Trigger` and the other trigger components forward `ref` to the child they decorate.

## 0.2.0

### Minor Changes

- 2e2bceb: Overlay panels are now swipe-to-dismiss on touch devices: Drawer, Sheet,
  Sidebar, and the adaptive `mobile="drawer"` Popover, DropdownMenu and
  ContextMenu.

  Under `(hover: none) and (pointer: coarse)` the `<dialog>` becomes a CSS
  scroll-snap container with a transparent `::before` rail beside (or above) the
  panel, so flinging the panel into the rail dismisses it. Gesture tracking,
  momentum and snap-back are the browser's own scrolling — the only JavaScript is
  a shared `installSwipe()` control plane that jumps the scroller to its open
  position and closes the dialog once a dismiss lands. CSS opts each overlay in
  with `--swipe`, whose value picks the axis and direction (`y` for the bottom
  drawers, `x` for Sheet, `-x` for Sidebar), so desktop keeps its existing
  transform transitions untouched. The backdrop dims in step with the gesture via
  a scroll-driven animation where supported.

  Safari only shipped `scrollend` in 26.2, so where it is missing the dismiss
  listener falls back to plain `scroll`. That is sound here because every dismiss
  position is a scroll boundary and `scroll-snap-stop` leaves exactly one other
  resting position, so arriving at the boundary already proves a dismiss.

  Two structural changes come with this, worth checking if you style either
  component's internals:

  - **Sheet** renders a `[k="sheet-panel"]` element wrapping its children. The
    dialog is the swipe scroller and the panel is the surface, which keeps your
    content in normal block flow at every breakpoint. Selectors written as
    `[k="sheet-content"] > …` now need to target through the panel; descendant
    selectors are unaffected.
  - **Sidebar** now lays out as a grid rather than a flex column, so direct
    children stack as grid rows. Children relying on flex behaviour (`flex: 1` to
    fill, for instance) may need adjusting.

  Also fixes a `mobile="drawer"` Popover/DropdownMenu/ContextMenu bug where
  closing appeared to have no animation: the panel inherited the desktop fade's
  `opacity: 0` with no transition covering it, so it vanished on the first frame
  while the slide-out played on an invisible element.

## 0.1.4

### Patch Changes

- ded0741: fix broken build

## 0.1.3

### Patch Changes

- 72118ca: README updates

## 0.1.2

### Patch Changes

- e496405: Initial release as `kinu`.
