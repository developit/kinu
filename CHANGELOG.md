# kinu

## 0.4.0

### Minor Changes

- 8df30c1: Importing one component now adds only that component's JS. `Button` alone drops from 3,757 B to 260 B gzipped.
- 45828f4: Name form fields `*Input`: `DatePicker`, `TimePicker`, `ColorPicker` and `FileUpload` are now `DateInput`, `TimeInput`, `ColorInput` and `FileInput`, and their `k` attributes change to match. Remove `Calendar`, which was only a second date field; use `DateInput`.
- 30363cc: **Submenus.** Nest a `DropdownMenu` inside a dropdown or context menu, with an `Item` as its trigger. On desktop it opens beside the item, flipping to stay on screen, where before it opened inside the parent and was cut off by it. Picking an item closes every level, Enter or Right opens one, and Escape or Left closes it and returns to the item. Arrow keys now reach submenu triggers and skip disabled and filtered-out items.

  **Large menus on phones.** At 640px and under, dropdown and context menus open over what was tapped, with 44px rows and a rounder panel, and stay inside the viewport. A submenu covers the item that opened it while its parent dims; give its content an `aria-label` to get a title row that goes back. `mobile="drawer"` still gives a bottom sheet, and `data-kinu-density` still controls row height.

  Items with `aria-checked="true"` show a checkmark, and a `<small>` inside an item becomes a second line.

  `Select` opens with the selected option over the control where customizable selects are supported, on phones and desktop, for up to 64 options.

- a8ee759: Lean harder on the platform: components now delegate to native DOM and CSS
  features where they exist, and fall back to today's behaviour where they don't.

  **Overlays run on the Popover API.** Popover, DropdownMenu and Combobox open in
  the top layer, so they can no longer be clipped by an ancestor's `overflow` or
  lose a `z-index` fight, and light dismiss, Escape and nested-menu management
  come from the browser. Triggers now issue `command="toggle-popover"`. Where CSS
  anchor positioning is missing (before Chrome 128, Safari 26 and Firefox 147),
  the overlay is placed from the trigger's measured position instead and kept
  inside the viewport; it stays put if the page scrolls while it is open. The old
  `<dialog>.show()` path is gone, so these three need the Popover API: Chrome
  114, Safari 17 or Firefox 125. Dialog, Sheet and Drawer do not.

  **Modals use `closedby`.** Dialog, Sheet, Drawer, Sidebar and ContextMenu default to
  `closedby="any"` for native light dismiss, with the JavaScript backdrop
  hit-test kept as a fallback that honours the same attribute.

  Behaviour changes worth knowing if you relied on the old behaviour:

  - **AlertDialog no longer closes on an outside click.** It was a verbatim
    re-export of Dialog, so it light-dismissed like one; it is now a wrapper
    defaulting to `closedby="closerequest"`, so dismissing an alert takes an
    explicit choice (Escape still closes).
  - **Toasts render above open modals.** The toast container is a manual popover
    and so joins the top layer — previously any `showModal()` surface covered it,
    which no `z-index` could fix.
  - **The adaptive `mobile="drawer"` conversion fires again.** Its `beforetoggle`
    interception listened on the bubble phase, and toggle events don't bubble.
  - **HoverCard is removed; use `<Popover interest>`.** A hover card is a
    popover that opens on interest rather than on click, so Popover now does
    both. `interest` gives its trigger `interestfor` in place of a click command
    (hover, keyboard focus or a touch long-press opens the content, losing
    interest closes it) and renders the content as a `<div popover="hint">` —
    not a `<dialog>`, which would pull focus into the card when it opens. The
    trigger must be a link or a button, the elements that can be interest
    invokers. Where Interest Invokers are missing (Firefox and Safari today),
    CSS alone reveals the content on `:hover` / `:focus-within` after the same
    0.5s delay. No JavaScript in either case. To migrate, rename
    `HoverCard`/`HoverCardTrigger`/`HoverCardContent` to
    `Popover interest`/`PopoverTrigger`/`PopoverContent`, and make the trigger's
    child a link or button.
  - **Drawer works on its own.** Every other swipe surface installed the swipe
    handlers; Drawer relied on one of them sharing the page, and on touch a
    Drawer by itself opened to a blank screen. Drawer now installs
    them itself.

  **Styling and platform polish**

  - Squircle corners (`corner-shape`) on rounded-rectangle surfaces, and
    translucent "material" surfaces on popovers, menus and toasts —
    all respecting `prefers-reduced-transparency`, `prefers-contrast` and
    `forced-colors`.
  - The elevation scale (`--k-shadow-1/2/3`) is now tinted from a single hue
    rather than pure black: retune every elevated surface by moving
    `--k-shadow-hsl` alone, and it darkens automatically under
    `prefers-contrast`. Values and role ordering are unchanged, so themes that
    override the three tokens (like claw) are unaffected.
  - **Radii are compensated for squircles.** A squircle cuts its corner less
    deeply than a circle of the same radius, so corners read as under-rounded
    once `corner-shape` applies. The `--k-radius-1..4` ramp now hangs off a
    derived `--k-corner-radius`, which inside `@supports (corner-shape: squircle)`
    resolves to `calc(var(--k-radius) * 1.8408964)` — the ratio that matches
    corner depth, `1 + 2^(-1/4)` — so every step of the ramp is compensated at
    once. `--k-radius` keeps its meaning and its `0.5rem` default, so you still
    theme in round-corner terms and browsers without `corner-shape` render
    exactly the radii they do today. Components too small to hold the larger
    radius cap it, so checkboxes, kbd, badges, tabs, toggles, skeletons and the
    date/time inputs keep their shape instead of clamping to pills.
  - **Restyling corners turns the scaling off with `--k-corner-scale: 1`.** The
    scaling is only correct while the corners really are squircles, so anything
    that sets `--k-corner-shape` should set this alongside it. kinu reads it as
    the fallback of the modifier, so setting it anywhere wins outright — no
    `!important`, no specificity contest. The bundled claw theme sets both: its
    radii come from Claude's design tokens, which were drawn as circular arcs.
  - Modal scrims (dialog, drawer, sheet, sidebar and the adaptive mobile drawers)
    share two tokens, `--k-scrim-alpha` (`0.48`) and `--k-scrim-filter`
    (`blur(5px) saturate(140%)`): a tint of the page's own colour over a softened
    view of it. Under `prefers-reduced-transparency` and `forced-colors` the
    filter drops and the tint gets stronger instead.
  - Fully themed `<select>` drop-down where `appearance: base-select` is
    supported: kinu's overlay treatment, item-styled options and a tinted
    `::checkmark`, with no JavaScript. On phones the picker is the same large menu
    DropdownMenu shows. Other engines keep the native
    popup.
  - **Tooltips answer a long press on touch.** `:hover` is emulated and sticky
    there, so a tap used to pin a tooltip open until you tapped elsewhere. On
    coarse pointers the tooltip is driven by `:active` instead and gated behind a
    500ms `transition-delay` — Android's long-press threshold — so it appears
    under a held finger and leaves the moment it lifts. Pure CSS; desktop hover
    and focus are untouched.
  - **A full-height drawer lends its colour to the browser chrome.** On touch, once
    a sheet is dragged tall enough to cover the top of the screen, the status bar
    takes its surface colour instead of the page it buried, and hands it back on
    the way down or on close — the bit of native polish a web sheet usually
    misses. CSS says what colour (`--k-theme-color`, defaulting to the sheet's own
    background; `initial` opts out) and the swipe control plane says when, off
    the `scrollend` it already listens for, so nothing new watches anything. kinu
    adds its own `theme-color` meta and removes it again, so one declared by the
    page is left exactly as it was. `mobile="drawer"` overlays get it too — same
    sheet, same rule.
  - **Drawers can open to a detent.** Set `--k-drawer-height` on a `Drawer.Content`
    (or a `mobile="drawer"` overlay) and the sheet opens to that height, expands
    to its full height when flicked up, and steps back down through the same
    height on the way to being dismissed — three resting heights instead of two.
    While the sheet still has room to grow, scrollable subregions inside it stand
    down so the drag grows the sheet rather than scrolling a list, the hand-off
    native sheets do; once it is fully expanded they scroll normally and hand
    their overscroll back to the sheet. Unset, drawers behave exactly as before.
  - **The grab pill keeps its clearance.** The 1rem above the first child moved
    off that child and onto the rail above it, so a heading that zeroes its own
    top margin — the usual way to start a sheet — no longer lands on the pill.
  - Scroll-driven edge fades on ScrollArea, `::scroll-marker` carousel dots,
    tabular figures, accent/caret theming, and optical text wrapping and trimming.
  - Sticky table headers cast a shadow only while stuck, via `scroll-state()`
    container queries.
  - **`data-color-scheme="light"` now declares `color-scheme: light`.** Only the
    dark blocks declared theirs, so a light subtree inherited `dark` from whatever
    enclosed it — the root under a dark OS, or an outer dark subtree — and every
    part the UA paints rather than kinu stayed dark on a light surface: date and
    time field internals and their pickers, spin buttons, the caret, scrollbars.
    A plain text input came out white on white. Pages that set `color-scheme`
    themselves are unaffected; kinu's sits in `@layer tokens` behind `:where()`.
  - **Menus no longer show a scrollbar.** Popover, DropdownMenu, ContextMenu,
    Combobox, Listbox and the themed `<select>` picker hide theirs — a long menu
    is a list you arrow through, not a document, and no native menu runs a trough
    down its edge. Where the classic bar is drawn (Windows, Linux, macOS set to
    "Show scroll bars: Always") it also ate a strip of the padding and cut across
    the rounded corner. Scrolling is unchanged, and `scrollable` remains the
    opt-in for a visible themed scrollbar.
  - Themed scrollbars in browsers without `::-webkit-scrollbar` (Firefox), plus
    `scrollbar-gutter: stable` on scrollables.
  - Anchored overlays hide when their trigger scrolls out of view
    (`position-visibility`).
  - New opt-in `virtual` attribute on List and Tree renders rows on demand with
    `content-visibility`, keeping content in the DOM for find-in-page and
    assistive tech — no virtualization library.

  **Smaller, too.** The overlay families share one implementation of their
  Root/Trigger/Close/Content parts, the command, swipe and menu code was trimmed,
  and the build targets ES2022, so the whole library is slightly smaller than
  before in minified+gzipped JS.

- d2dd548: Support Preact 11, and drop Kinu's ref-forwarding shim in favour of Preact 11's native `ref`-as-prop for function components.

  The peer dependency is now `preact@^10.26.8 || ^11.0.0`. The `options._diff` hook and `forwardRef()` tagging are gone, which
  shrinks a single-component bundle by ~25% gzipped and removes Kinu's only global `options` hook.

  **Preact 10:** components still render and their types still check, but `ref` on a Kinu component no longer reaches the DOM
  element — it resolves to the component instance, as with any Preact 10 function component. Upgrade to Preact 11 to forward refs.

### Patch Changes

- 5f96e53: Fix swipe-to-dismiss on `<Drawer>` leaving an invisible modal open on touch devices. `Drawer` never installed the shared swipe helper, so unless another swipe-capable component (Sheet, Popover, DropdownMenu, ContextMenu, Sidebar) was on the page, swiping the drawer away scrolled it onto its transparent spacer without closing the dialog, leaving the page inert until the next tap.
- c1970da: Default button elements to `type="button"` to prevent unintended form submissions
- 38bf225: Fix `pnpm lint` failures: add biome overrides for CSS files with unsupported syntax, fix demo SVG a11y and style issues, add lint check to WORKFLOW.md.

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
