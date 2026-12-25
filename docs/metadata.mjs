export default [
  {
    slug: 'overview',
    title: 'kinu Overview',
    section: 'Foundations',
    category: 'Introduction',
    order: 1,
    file: 'pages/overview.md'
  },
  {
    slug: 'theming',
    title: 'Theming & Tokens',
    section: 'Foundations',
    category: 'Styling',
    order: 2,
    file: 'pages/theming.md'
  },
  {
    slug: 'commands',
    title: 'Command Attributes',
    section: 'Foundations',
    category: 'Interactivity',
    order: 3,
    file: 'pages/commands.md'
  },
  {
    slug: 'base-css',
    title: 'Base Styles',
    section: 'Foundations',
    category: 'Styling',
    order: 3,
    file: 'pages/base-styles.md'
  },
  {
    slug: 'forms',
    title: 'Forms & Validation',
    section: 'Foundations',
    category: 'Forms',
    order: 4,
    file: 'pages/forms.md'
  },
  {
    slug: 'accordion',
    title: 'Accordion',
    section: 'Components',
    category: 'Data Display',
    order: 1,
    folder: 'accordion',
    description:
      'Disclosure built on the native `<details>` element with smooth open and close animation.',
    usage: `<Accordion open>\n  <summary>Details</summary>\n  <p>Hidden content</p>\n</Accordion>`,
    notes: [
      'Forwards every native `<details>` attribute so you can control open state.',
      'Provide your own `<summary>` element to define the trigger.',
      'Pass the same `name` to multiple accordions to make them mutually exclusive — only one can be open at a time in a group (HTML 2024 `<details name>`).'
    ]
  },
  {
    slug: 'alert',
    title: 'Alert',
    section: 'Components',
    category: 'Feedback',
    order: 1,
    folder: 'alert',
    description: 'Inline status message with tone variants.',
    usage: '<Alert variant="info">Heads up!</Alert>',
    notes: [
      'Renders a `<div>` so you can include any markup you need.',
      'Supports `destructive`, `info`, `success`, and `warning` tone variants.'
    ]
  },
  {
    slug: 'alert-dialog',
    title: 'Alert Dialog',
    section: 'Components',
    category: 'Actions',
    order: 4,
    folder: 'alert-dialog',
    description: 'Alias of Dialog with alert-focused styling defaults.',
    usage: `<AlertDialog>\n  <AlertDialog.Trigger>Delete</AlertDialog.Trigger>\n  <AlertDialog.Content>Confirm action</AlertDialog.Content>\n</AlertDialog>`,
    notes: [
      'Builds on Dialog, so Trigger, Content and Close work the same way.',
      'Unlike Dialog, an alert does not close on an outside click — dismissing it takes an explicit choice. Escape still closes it. Set `closedby="any"` on AlertDialog.Content to opt back into light dismiss.',
      'Use when you want dialog markup that communicates a destructive decision.'
    ]
  },
  {
    slug: 'aspect-ratio',
    title: 'Aspect Ratio',
    section: 'Components',
    category: 'Layout',
    order: 2,
    folder: 'aspect-ratio',
    description: 'Maintains responsive boxes at a fixed ratio using pure CSS.',
    usage: `<AspectRatio ratio="16 / 9">\n  <img src="..." alt="Video thumbnail" />\n</AspectRatio>`,
    notes: ['Wraps a `<div>` that defines the ratio using a CSS custom property.']
  },
  {
    slug: 'avatar',
    title: 'Avatar',
    section: 'Components',
    category: 'Data Display',
    order: 1,
    folder: 'avatar',
    description: 'Styled `<img>` avatar that falls back to initials from the alt text.',
    usage: '<Avatar alt="JM" src="/user.jpg" />',
    notes: [
      'Uses the alt attribute content as a CSS-rendered fallback when the image fails.',
      'Override dimensions in CSS if you need sizes other than the 2rem default.',
      'Wrap several avatars in `<Avatar.Group>` to get the overlapping stacked layout.'
    ]
  },
  {
    slug: 'badge',
    title: 'Badge',
    section: 'Components',
    category: 'Data Display',
    order: 0,
    folder: 'badge',
    description: 'Tiny inline status indicator with multiple tone variants.',
    usage: '<Badge variant="secondary">New</Badge>'
  },
  {
    slug: 'chip',
    title: 'Chip',
    section: 'Components',
    category: 'Data Display',
    order: 0,
    folder: 'chip',
    description: 'Badge-like label with an optional inline action button.',
    usage: '<Chip>Tag<Chip.Button onClick={remove}>×</Chip.Button></Chip>',
    notes: [
      'Chip.Button fires standard click events with no custom event wiring.',
      'Use the selected attribute to mark a chip as active.',
      'Chip.Button automatically spans the full height and hugs the rounded edge.'
    ]
  },
  {
    slug: 'breadcrumb',
    title: 'Breadcrumb',
    section: 'Components',
    category: 'Navigation',
    order: 2,
    folder: 'breadcrumb',
    description: 'Composable breadcrumb trail built from list primitives.',
    usage: `<Breadcrumb>\n  <BreadcrumbList>\n    <BreadcrumbItem><BreadcrumbLink href="/">Home</BreadcrumbLink></BreadcrumbItem>\n  </BreadcrumbList>\n</Breadcrumb>`,
    notes: [
      'Ships structural wrappers so you can supply router-aware links.',
      'Uses semantic list markup for accessibility.'
    ]
  },
  {
    slug: 'item',
    title: 'Item',
    section: 'Components',
    category: 'Actions',
    order: 0,
    folder: 'item',
    description: 'Generic selectable item for lists, menus, comboboxes, and more.',
    usage: '<Item selected>Inbox</Item>',
    notes: [
      'Renders as `<button>` by default, or `<a>` when href is provided.',
      'The same component works in every list-like context: List, Listbox, DropdownMenu, ContextMenu, Combobox.',
      'Also available as `.Item` on parent components (e.g. `DropdownMenu.Item`).',
      '`<Item.Field>` renders as `<label>` so the whole row acts as the click target for a nested form control — drop a `<Checkbox>`, `<Switch>`, `<Radio>`, `<Input>`, `<Slider>`, etc. inside it.'
    ]
  },
  {
    slug: 'button',
    title: 'Button',
    section: 'Components',
    category: 'Actions',
    order: 0,
    folder: 'button',
    description:
      'Button component that forwards props to `<button>` or `<a>` when href is provided.',
    usage: '<Button variant="outline">Action</Button>',
    notes: [
      'Use the loading attribute to reflect pending state without extra handlers.',
      'Supports size attributes (sm, md, lg, icon) controlled purely with CSS.'
    ]
  },
  {
    slug: 'calendar',
    title: 'Calendar',
    section: 'Components',
    category: 'Data Input',
    order: 6,
    folder: 'calendar',
    description: 'Styled wrapper around the native `<input type="date">` element.',
    usage: '<Calendar />',
    notes: [
      'Forwards every standard input attribute, defaulting type to "date".',
      'Uses the browser\'s native date picker UI for accessibility and localisation.'
    ]
  },
  {
    slug: 'card',
    title: 'Card',
    section: 'Components',
    category: 'Data Display',
    order: 1,
    folder: 'card',
    description: 'Surface container with padding, border, and typography defaults.',
    usage: `<Card>\n  <h3>Title</h3>\n  <p>Content</p>\n</Card>`,
    notes: ['Wraps a `<div>` and exposes padding/variant control via attributes.']
  },
  {
    slug: 'carousel',
    title: 'Carousel',
    section: 'Components',
    category: 'Data Display',
    order: 6,
    folder: 'carousel',
    description: 'Scroll snapping carousel with previous/next helpers.',
    usage: `<Carousel>\n  <CarouselContent>\n    <CarouselItem>Slide</CarouselItem>\n  </CarouselContent>\n  <CarouselPrevious />\n  <CarouselNext />\n</Carousel>`,
    notes: [
      'Leverages CSS scroll snap for buttery momentum.',
      'Content remains fully declarative.',
      'Add `dots` to CarouselContent for native `::scroll-marker` pagination — CSS-only, and it degrades to no dots where the pseudo-element is unsupported.'
    ]
  },
  {
    slug: 'checkbox',
    title: 'Checkbox',
    section: 'Components',
    category: 'Data Input',
    order: 2,
    folder: 'checkbox',
    description: 'Accessible checkbox input with custom visuals.',
    usage: '<Checkbox checked aria-label="Accept" />',
    notes: [
      'Wraps `<input type="checkbox">` so forms just work.',
      'Supports data-state="indeterminate" styling for tri-state usage.'
    ]
  },
  {
    slug: 'collapsible',
    title: 'Collapsible',
    section: 'Components',
    category: 'Data Display',
    order: 2,
    folder: 'collapsible',
    description: 'Minimal hide/show container built on `<details>` without default markers.',
    usage: '<Collapsible open summary="Trigger">Hidden content</Collapsible>',
    notes: [
      'Expose the open attribute for controlled usage.',
      'Great for FAQs when you want custom trigger markup.'
    ]
  },
  {
    slug: 'combobox',
    title: 'Combobox',
    section: 'Components',
    category: 'Data Input',
    order: 7,
    folder: 'combobox',
    description: 'Autocomplete input with trigger, list, and option primitives.',
    usage: `<Combobox>\n  <ComboboxInput placeholder="Search" />\n  <ComboboxList>\n    <ComboboxOption>One</ComboboxOption>\n  </ComboboxList>\n</Combobox>`,
    notes: [
      'Uses command/commandFor attributes for disclosure logic.',
      'Keep option counts manageable for usability.'
    ]
  },
  {
    slug: 'listbox',
    title: 'Listbox',
    section: 'Components',
    category: 'Data Input',
    order: 7,
    folder: 'listbox',
    description: 'Non-modal filterable list for inline search and selection.',
    usage: `<Listbox>\n  <ListboxInput placeholder="Filter..." />\n  <ListboxList>\n    <ListboxOption>Apple</ListboxOption>\n  </ListboxList>\n</Listbox>`,
    notes: [
      'Selection is developer-controlled via the selected attribute on options.',
      'Shares filtering logic with Combobox via the filterItems utility.',
      'Unlike Combobox, the list is always visible with no dialog or popover.',
      'Put it directly inside `Dialog.Content` for a command palette: the input gets focus, Enter runs the first match, and the arrow keys move through the rest.'
    ]
  },
  {
    slug: 'context-menu',
    title: 'Context Menu',
    section: 'Components',
    category: 'Actions',
    order: 7,
    folder: 'context-menu',
    description: 'Right-click context menu powered by the native dialog element.',
    usage: `<ContextMenu>\n  <ContextMenuTrigger>Right click this area</ContextMenuTrigger>\n  <ContextMenuContent>\n    <ContextMenuItem>Copy</ContextMenuItem>\n  </ContextMenuContent>\n</ContextMenu>`,
    notes: [
      'Installs the commands polyfill when rendered.',
      'Menu content is focus-trapped via `<dialog>`.',
      'Set `mobile="drawer"` on `ContextMenuContent` to render as a bottom-sheet on narrow viewports (≤640px).',
      'On phones (≤640px) the menu opens over what was tapped, with large rows. An explicit `data-kinu-density` still controls row density.',
      'For a submenu, nest a `DropdownMenu` and use an `Item` as its trigger. It opens beside the item on desktop and over it on phones, where the content\'s `aria-label` becomes a title row that goes back. Picking an item closes every level.',
      'An item with `aria-checked="true"` gets a checkmark, and a `<small>` inside an item becomes a second line.'
    ]
  },
  {
    slug: 'file-upload',
    title: 'File Upload',
    section: 'Components',
    category: 'Data Input',
    order: 8,
    folder: 'file-upload',
    description: 'Native file input with a styled button for selecting local files.',
    usage: '<FileUpload accept="image/*" />',
    notes: [
      'Sets type="file" for you and forwards all native input props.',
      'Use the accept prop to restrict selectable file types.',
      'Use capture="user" or capture="environment" to invoke the camera on mobile.'
    ]
  },
  {
    slug: 'color-picker',
    title: 'Color Picker',
    section: 'Components',
    category: 'Data Input',
    order: 7,
    folder: 'color-picker',
    description: 'Styled color swatch input that opens the native OS color picker.',
    usage: '<ColorPicker />',
    notes: [
      'Sets type="color" for you and forwards all native input props.',
      'Pairs naturally with `Input` inside an `InputGroup` to show an editable hex value alongside the swatch.',
    ]
  },
  {
    slug: 'date-picker',
    title: 'Date Picker',
    section: 'Components',
    category: 'Data Input',
    order: 8,
    folder: 'date-picker',
    description: 'Styled date input that shares the same foundation as Calendar.',
    usage: '<DatePicker />',
    notes: [
      'Sets type="date" for you and forwards all native input props.',
      'Pairs nicely with popovers if you need a custom calendar shell.'
    ]
  },
  {
    slug: 'time-picker',
    title: 'Time Picker',
    section: 'Components',
    category: 'Data Input',
    order: 9,
    folder: 'time-picker',
    description: 'Styled time input that shares the same foundation as Date Picker.',
    usage: '<TimePicker />',
    notes: [
      'Sets type="time" for you and forwards all native input props.',
      'Use the step prop to constrain selectable intervals, e.g. step={1800} for 30-minute increments.',
    ]
  },
  {
    slug: 'dialog',
    title: 'Dialog',
    section: 'Components',
    category: 'Actions',
    order: 3,
    folder: 'dialog',
    description: 'Composable modal built on the native `<dialog>` element.',
    usage: `<Dialog>\n  <DialogTrigger><Button>Open</Button></DialogTrigger>\n  <DialogContent>Modal body</DialogContent>\n  <DialogClose><Button>Close</Button></DialogClose>\n</Dialog>`,
    notes: [
      'Relies on command attributes instead of portal gymnastics.',
      'Dialog.Content forwards all native `<dialog>` props.',
      'For controlled state, pass `open` to `Dialog.Content` and wire `onClose` — the native `open` attribute is promoted to a modal by a small internal hook, and the browser\'s `close` event drives the state-sync callback.'
    ]
  },
  {
    slug: 'drawer',
    title: 'Drawer',
    section: 'Components',
    category: 'Actions',
    order: 5,
    folder: 'drawer',
    description: 'Bottom sheet style overlay with trigger and close helpers.',
    usage: `<Drawer>\n  <DrawerTrigger><Button>Open</Button></DrawerTrigger>\n  <DrawerContent>Content</DrawerContent>\n  <DrawerClose><Button>Close</Button></DrawerClose>\n</Drawer>`,
    notes: [
      'Positions content with CSS variables so you can change direction.',
      'Attach Drawer.Close to any element that should dismiss.',
      'On touch devices the drawer is swipeable — swipe down to dismiss. The gesture uses native CSS scroll-snapping with no wrapper elements.',
      'On touch, a sheet dragged tall enough to cover the top of the screen lends its colour to the browser\'s own chrome (the `theme-color` meta), so the status bar reads as part of the sheet instead of the page underneath. It hands it straight back on the way down or on close, and never touches a `theme-color` the page declared itself. Tune it with `--k-theme-color` on `DrawerContent`, or set that to `initial` to opt out.',
      'Set `--k-drawer-height` on `DrawerContent` to open to a detent instead of full height: the sheet opens at that height, expands to fit its content when flicked up, and stops there again on the way down. Scrollable subregions inside stay put while the sheet still has room to grow, so a drag grows the sheet before it scrolls a list — the same hand-off native sheets do. Leave it unset for a single fully-open height.'
    ]
  },
  {
    slug: 'dropdown-menu',
    title: 'Dropdown Menu',
    section: 'Components',
    category: 'Actions',
    order: 6,
    folder: 'dropdown-menu',
    description: 'Command-driven dropdown built on top of `<dialog>`.',
    usage: `<DropdownMenu>\n  <DropdownMenuTrigger><Button>Open</Button></DropdownMenuTrigger>\n  <DropdownMenuContent>\n    <DropdownMenuItem>Item</DropdownMenuItem>\n  </DropdownMenuContent>\n</DropdownMenu>`,
    notes: [
      'Menu items render as `<button>` elements by default.',
      'Automatically closes when an item dispatches the close command.',
      'Set `mobile="drawer"` on `DropdownMenuContent` to adapt to a bottom-sheet on narrow viewports (≤640px).',
      'On phones (≤640px) the menu opens over what was tapped, with large rows. An explicit `data-kinu-density` still controls row density.',
      'For a submenu, nest a `DropdownMenu` and use an `Item` as its trigger. It opens beside the item on desktop and over it on phones, where the content\'s `aria-label` becomes a title row that goes back. Picking an item closes every level.',
      'An item with `aria-checked="true"` gets a checkmark, and a `<small>` inside an item becomes a second line.'
    ]
  },
  {
    slug: 'input',
    title: 'Input',
    section: 'Components',
    category: 'Data Input',
    order: 1,
    folder: 'input',
    description: 'Text input with size, tone, and invalid states handled in CSS.',
    usage: '<Input placeholder="Email" type="email" />',
    notes: [
      'Wraps the native `<input>` element so forms behave as expected.',
      'Supports size="sm" and size="lg" for compact or spacious layouts.'
    ]
  },
  {
    slug: 'input-group',
    title: 'Input Group',
    section: 'Components',
    category: 'Data Input',
    order: 2,
    folder: 'input-group',
    description: 'Compact fieldset wrapper for joined controls like input and button rows.',
    usage: `<InputGroup>
  <Input placeholder="Search" />
  <Button variant="outline">Go</Button>
</InputGroup>`,
    notes: [
      'Uses CSS-only border and radius joining for grouped controls.',
      'Works with both kinu primitives and native form elements.'
    ]
  },
  {
    slug: 'label',
    title: 'Label',
    section: 'Components',
    category: 'Data Input',
    order: 9,
    folder: 'label',
    description: 'Typography-aligned label component for form controls.',
    usage: '<Label htmlFor="name">Name</Label>',
    notes: [
      'Wraps the native `<label>` element and forwards htmlFor.',
      'Pair with controls to provide accessible names.'
    ]
  },
  {
    slug: 'menubar',
    title: 'Menubar',
    section: 'Components',
    category: 'Navigation',
    order: 4,
    folder: 'menubar',
    description: 'Horizontal command bar composed of styled buttons.',
    usage: `<Menubar>\n  <MenubarItem>File</MenubarItem>\n</Menubar>`,
    notes: ['Pairs nicely with dropdowns for nested menus.']
  },
  {
    slug: 'navigation-menu',
    title: 'Navigation Menu',
    section: 'Components',
    category: 'Navigation',
    order: 3,
    folder: 'navigation-menu',
    description: 'Composable navigation with list, item, and link helpers.',
    usage: `<NavigationMenu>\n  <NavigationMenuList>\n    <NavigationMenuItem>\n      <NavigationMenuLink href="/docs">Docs</NavigationMenuLink>\n    </NavigationMenuItem>\n  </NavigationMenuList>\n</NavigationMenu>`,
    notes: [
      'Zero runtime state; rely on CSS for active styling.',
      'Ideal for top-level navigation bars.'
    ]
  },
  {
    slug: 'pagination',
    title: 'Pagination',
    section: 'Components',
    category: 'Navigation',
    order: 5,
    folder: 'pagination',
    description: 'Semantic pagination list with previous/next helpers.',
    usage: `<Pagination>\n  <PaginationList>\n    <PaginationItem><PaginationLink aria-current="page">1</PaginationLink></PaginationItem>\n  </PaginationList>\n</Pagination>`,
    notes: [
      'Renders `<nav>` and list markup for accessibility.',
      'Use aria-current on the active page link.'
    ]
  },
  {
    slug: 'popover',
    title: 'Popover',
    section: 'Components',
    category: 'Layout',
    order: 2,
    folder: 'popover',
    description: 'Lightweight popover using native dialog with trigger/content primitives.',
    usage: `<Popover>\n  <PopoverTrigger><Button>Open</Button></PopoverTrigger>\n  <PopoverContent>Content</PopoverContent>\n  <PopoverClose><Button>Close</Button></PopoverClose>\n</Popover>`,
    notes: [
      'Control placement with the placement attribute on PopoverContent.',
      'Set `mobile="drawer"` on PopoverContent to render as a bottom-sheet drawer on small screens (≤640px). It takes `--k-drawer-height` for a detent and `--k-theme-color` for the browser chrome at full height, same as Drawer.',
      'Stays declarative thanks to the commands polyfill.',
      'For a hover card, add `interest`: `<Popover interest><PopoverTrigger><a href="/u/ada">@ada</a></PopoverTrigger><PopoverContent>…</PopoverContent></Popover>`. The trigger gets `interestfor` instead of a click command, so hover, keyboard focus or a touch long-press opens the content and leaving dismisses it. The trigger must be a link or a button. Content renders as `<div popover="hint">`, not a `<dialog>`, so it never takes focus. Interest Invokers ship in Chromium 142+; elsewhere CSS alone reveals the content on `:hover` / `:focus-within` (no touch long-press, and it is not in the top layer).'
    ]
  },
  {
    slug: 'progress',
    title: 'Progress',
    section: 'Components',
    category: 'Feedback',
    order: 3,
    folder: 'progress',
    description: 'Styled progress meter with determinate and indeterminate states.',
    usage: '<Progress value={60} max={100} />',
    notes: [
      'Wraps the native `<progress>` element for semantics.',
      'Use the data-state attribute for indeterminate styling.'
    ]
  },
  {
    slug: 'progress-ring',
    title: 'Progress Ring',
    section: 'Components',
    category: 'Feedback',
    order: 3,
    folder: 'progress-ring',
    description: 'Circular progress indicator rendered entirely in CSS via conic-gradient and a radial mask.',
    usage: '<ProgressRing value={60} max={100} />',
    notes: [
      'Pure CSS: uses typed `attr()` to read `value`/`max` directly from the DOM (Chrome 133+, Safari 18.4+, Firefox 140+).',
      'Omit `value` (or pass `undefined`) to render an indeterminate spinning ring, matching native `<progress>` semantics.',
      'Override `--k-progress-ring-size` and `--k-progress-ring-thickness` to customise dimensions.'
    ]
  },
  {
    slug: 'radio-group',
    title: 'Radio Group',
    section: 'Components',
    category: 'Data Input',
    order: 3,
    folder: 'radio-group',
    description: 'Container that styles a set of native radio inputs.',
    usage: `<RadioGroup>\n  <Radio name="plan" value="basic" />\n  <Radio name="plan" value="pro" />\n</RadioGroup>`,
    notes: [
      'Radio renders an `<input type="radio">` so browser form behavior stays intact.',
      'Use the native name/value model or controlled props to manage selection.'
    ]
  },
  {
    slug: 'resizable',
    title: 'Resizable',
    section: 'Components',
    category: 'Layout',
    order: 4,
    folder: 'resizable',
    description: 'Resizable container that exposes native CSS handles.',
    usage: '<Resizable style={{width: "20rem", height: "12rem"}} />',
    notes: [
      'Wraps a `<div>` with resize: both so the browser handles drag gestures.',
      'Perfect for scratchpads, preview panes, or demos where users adjust size.'
    ]
  },
  {
    slug: 'scroll-area',
    title: 'Scroll Area',
    section: 'Components',
    category: 'Layout',
    order: 3,
    folder: 'scroll-area',
    description: 'Overflow wrapper with custom scrollbars and shadow indicators.',
    usage: `<ScrollArea style={{height: '200px'}}><div>Long content</div></ScrollArea>`,
    notes: [
      'Applies scroll shadows using CSS masks.',
      'Forwards native overflow attributes for flexibility.',
      '`stick` starts at the bottom and stays there as content grows, until the user scrolls up. It is CSS only. Wrap the content in a single element, since the scroll box is a reversed flex column.'
    ]
  },
  {
    slug: 'select',
    title: 'Select',
    section: 'Components',
    category: 'Data Input',
    order: 4,
    folder: 'select',
    description: 'Styled native `<select>` element with size variants.',
    usage: `<Select>\n  <option>One</option>\n</Select>`,
    notes: [
      'Leverages the platform picker on touch devices; where `appearance: base-select` is supported, kinu themes the picker itself and renders it as a bottom sheet on screens ≤640px.',
      'Supports native multiple and size attributes.'
    ]
  },
  {
    slug: 'separator',
    title: 'Separator',
    section: 'Components',
    category: 'Layout',
    order: 5,
    folder: 'separator',
    description: 'Semantic horizontal or vertical divider.',
    usage: '<Separator />',
    notes: [
      'Rendered as a `<div>` so you can set orientation via attribute.',
      'Use decorative when the separator is purely visual.'
    ]
  },
  {
    slug: 'sheet',
    title: 'Sheet',
    section: 'Components',
    category: 'Actions',
    order: 9,
    folder: 'sheet',
    description: 'Side or bottom sheet overlay with directional variants.',
    usage: `<Sheet>\n  <SheetTrigger><Button>Open</Button></SheetTrigger>\n  <SheetContent side="right">Panel</SheetContent>\n  <SheetClose><Button>Close</Button></SheetClose>\n</Sheet>`,
    notes: [
      'Control the slide direction with the side attribute on SheetContent.',
      'SheetClose attaches the close command to any child element.',
      'On touch devices the sheet is swipeable — swipe it back toward the edge it came from to dismiss. The gesture is native CSS scroll-snapping, so momentum and snap-back come from the browser.',
      'SheetContent wraps your children in a `[k="sheet-panel"]` element: the dialog is the swipe scroller and the panel is the surface, which keeps content in normal block flow at every breakpoint. Style through the panel if you target direct children (`[k="sheet-content"] > …`); descendant selectors are unaffected.'
    ]
  },
  {
    slug: 'sidebar',
    title: 'Sidebar',
    section: 'Components',
    category: 'Layout',
    order: 6,
    folder: 'sidebar',
    description: 'Responsive sidebar dialog that collapses on mobile.',
    usage: `<Sidebar id="app-sidebar">\n  <nav>...</nav>\n</Sidebar>\n<SidebarTrigger commandFor="app-sidebar">Toggle</SidebarTrigger>`,
    notes: [
      'Renders a `<dialog>` so it can slide in as a modal on small screens.',
      'SidebarTrigger toggles the hidden/open state with the command attribute.',
      'In its mobile modal mode on touch devices the sidebar is swipeable — swipe left to dismiss. The gesture is native CSS scroll-snapping, so momentum and snap-back come from the browser.',
      'Lays out as a grid, so direct children stack as rows. In the swipe mode the last child fills the remaining height and scrolls, which suits a fixed header followed by scrolling navigation.'
    ]
  },
  {
    slug: 'spinner',
    title: 'Spinner',
    section: 'Components',
    category: 'Feedback',
    order: 2,
    folder: 'spinner',
    description: 'Inline loading indicator for compact pending states.',
    usage: '<Spinner aria-label="Loading" />',
    notes: [
      'Wraps a <span> and animates purely in CSS.',
      'Supports size="sm" and size="lg" attributes for dense or prominent loading states.'
    ]
  },
  {
    slug: 'skeleton',
    title: 'Skeleton',
    section: 'Components',
    category: 'Data Display',
    order: 4,
    folder: 'skeleton',
    description: 'Animated shimmer placeholder for loading states.',
    usage: '<Skeleton style={{height: "1.5rem"}} />',
    notes: [
      'Wraps a `<div>` so you can size it however you want.',
      'Use data-rounded to switch to pill skeletons.'
    ]
  },
  {
    slug: 'slider',
    title: 'Slider',
    section: 'Components',
    category: 'Data Input',
    order: 5,
    folder: 'slider',
    description: 'Range input with CSS-driven track and thumb styling.',
    usage: '<Slider min={0} max={100} value={50} />',
    notes: [
      'Wraps `<input type="range">` for seamless form integration.',
      'Supports data-orientation for vertical sliders.'
    ]
  },
  {
    slug: 'switch',
    title: 'Switch',
    section: 'Components',
    category: 'Data Input',
    order: 6,
    folder: 'switch',
    description: 'Accessible toggle switch built from a checkbox input.',
    usage: '<Switch checked />',
    notes: [
      'It is just a checkbox under the hood so forms stay in sync.',
      'Use aria-label or pair with `<Label>` for accessible naming.'
    ]
  },
  {
    slug: 'table',
    title: 'Table',
    section: 'Components',
    category: 'Data Display',
    order: 2,
    folder: 'table',
    description: 'Table wrapper with zebra striping and compact density.',
    usage: `<Table>\n  <thead>...</thead>\n  <tbody>...</tbody>\n</Table>`,
    notes: [
      'Uses native `<table>` markup so semantics stay intact.',
      'Pass `sticky` to make `<thead>` cells stick to the top of the nearest scroll container. Wrap the table in a scrollable element (e.g. `<div style={{maxHeight: \'12rem\', overflow: \'auto\'}}>`) so the header has somewhere to stick relative to.'
    ]
  },
  {
    slug: 'tabs',
    title: 'Tabs',
    section: 'Components',
    category: 'Navigation',
    order: 1,
    folder: 'tabs',
    description: 'TabList, Tab, and TabPanel wrappers using aria attributes.',
    usage: `<TabList role="tablist">\n  <Tab role="tab" aria-selected="true">Account</Tab>\n  <Tab role="tab" aria-selected="false">Password</Tab>\n</TabList>\n<TabPanel role="tabpanel">Account settings</TabPanel>`,
    notes: [
      'Control selection state by toggling aria-selected.',
      'TabPanel toggles the hidden attribute so CSS handles transitions.'
    ]
  },
  {
    slug: 'list',
    title: 'List',
    section: 'Components',
    category: 'Navigation',
    order: 1,
    folder: 'list',
    description: 'Interactive selectable list with shared item styling.',
    usage: `<List>\n  <List.Item selected>Inbox</List.Item>\n  <List.Item>Drafts</List.Item>\n</List>`,
    notes: [
      'Items render as `<button>` by default, or `<a>` when href is provided.',
      'Use variant="nav" for sidebar-style navigation with softer accent colors.',
      'Shares the same item styles as DropdownMenuItem and ComboboxOption.',
      'Add `virtual` for very long lists: rows render on demand via CSS `content-visibility`, with no virtualization library. Unlike JS virtualization the rows stay in the DOM, so find-in-page and assistive tech still reach them.'
    ]
  },
  {
    slug: 'textarea',
    title: 'Textarea',
    section: 'Components',
    category: 'Data Input',
    order: 10,
    folder: 'textarea',
    description: 'Text area with matching input styling, variants, and sizes.',
    usage: '<Textarea rows={4} placeholder="Write here" />',
    notes: [
      'Wraps the native `<textarea>` for full form support.',
      'Use the resize attribute to control user resizing.',
      'Pass `autosize` to let the textarea grow with its content via native `field-sizing: content`. Supported in Chromium and Firefox; gracefully falls back to the fixed-height default elsewhere.'
    ]
  },
  {
    slug: 'toggle',
    title: 'Toggle',
    section: 'Components',
    category: 'Data Input',
    order: 11,
    folder: 'toggle',
    description: 'ARIA-pressed aware button for on/off interactions.',
    usage: '<Toggle pressed={value}>Bold</Toggle>',
    notes: [
      'Wraps `<button>` so keyboard support comes for free.',
      'Use the `pressed` prop for state; it maps to `aria-pressed` on the DOM.'
    ]
  },
  {
    slug: 'toggle-group',
    title: 'Toggle Group',
    section: 'Components',
    category: 'Data Input',
    order: 12,
    folder: 'toggle-group',
    description: 'Container that lets Toggle buttons coordinate pressed state.',
    usage: `<ToggleGroup>\n  <Toggle>Bold</Toggle>\n  <Toggle>Italic</Toggle>\n</ToggleGroup>`,
    notes: [
      'Each Toggle toggles aria-pressed and clears other toggles in the same group.',
      'Pass props like disabled or value straight to the underlying `<button>`.'
    ]
  },
  {
    slug: 'tooltip',
    title: 'Tooltip',
    section: 'Components',
    category: 'Feedback',
    order: 1,
    folder: 'tooltip',
    description: 'Hover/focus tooltip with placement attributes and CSS timing.',
    usage: '<Tooltip text="Info"><Button>Hover</Button></Tooltip>',
    notes: [
      'Uses data attributes for fade transitions.',
      'Position via the placement attribute without extra JS.',
      'On touch (coarse pointers) the tooltip answers a long press: hold for 500ms to show it, lift to dismiss. Hover is ignored there, since it is emulated and would otherwise pin the tooltip open after a tap.'
    ]
  },
  {
    slug: 'typography',
    title: 'Typography',
    section: 'Foundations',
    category: 'Styling',
    order: 0,
    file: 'pages/typography.md'
  },
  {
    slug: 'toast',
    title: 'Toast',
    section: 'Components',
    category: 'Feedback',
    order: 5,
    file: 'pages/toast.md'
  },
  {
    slug: 'kbd',
    title: 'Kbd',
    section: 'Components',
    category: 'Data Display',
    order: 3,
    folder: 'kbd',
    description: 'Styled `<kbd>` wrapper for keyboard shortcut glyphs.',
    usage: '<Kbd>⌘K</Kbd>',
    notes: [
      'Wraps the native `<kbd>` element so semantics stay intact.',
      'Combine multiple keys in a single `<Kbd>` (e.g. `⌘S`) to render them as one keycap.',
      "Pairs naturally with `Item` rows — drop a `<Kbd style={{marginLeft: 'auto'}}>` inside an item to show the shortcut on the trailing edge."
    ]
  },
  {
    slug: 'empty',
    title: 'Empty',
    section: 'Components',
    category: 'Data Display',
    order: 3,
    folder: 'empty',
    description: 'Centered placeholder for no-data / no-results states.',
    usage: `<Empty>\n  <h3>No results</h3>\n  <p>Try a different search.</p>\n</Empty>`,
    notes: [
      'Centers heading, body text, and optional actions in a flex column.',
      'Headings inherit the foreground color; body text defaults to muted foreground.'
    ]
  },
  {
    slug: 'field',
    title: 'Field',
    section: 'Components',
    category: 'Data Input',
    order: 0,
    folder: 'field',
    description: 'Layout wrapper that groups a label, control, description, and error message.',
    usage: `<Field>\n  <Field.Label>\n    Email\n    <Input type="email" required />\n  </Field.Label>\n  <Field.Description>We'll never share it</Field.Description>\n  <Field.Error>Please enter a valid email</Field.Error>\n</Field>`,
    notes: [
      'Nests the control inside `Field.Label` so native `<label>` implicit association handles pairing — no `id`/`htmlFor` plumbing needed.',
      '`Field.Label` is an alias of `Label`, so the regular label styles and props apply.',
      '`:has(:invalid)` turns the label destructive when any descendant control fails validation.',
      '`Field.Error` renders with `role="alert"` so assistive tech announces it when shown.'
    ]
  },
  {
    slug: 'otp-input',
    title: 'OTP Input',
    section: 'Components',
    category: 'Data Input',
    order: 2,
    folder: 'otp',
    description: 'Single `<input>` styled as N segmented one-time-code cells.',
    usage: '<OTPInput maxLength={6} />',
    notes: [
      'Defaults to `type="password"`, `inputMode="numeric"`, `autoComplete="one-time-code"`, and `pattern="\\\\d*"` — iOS SMS autofill, paste, and password managers just work.',
      'The visual cell count reads directly from the `maxlength` HTML attribute via CSS `attr()`, so just set `maxLength` and the cells follow.',
      'Each cell is `--k-otp-cell` wide (defaults to `2.5rem`); total input width is `maxLength × --k-otp-cell`. Override the variable to resize.'
    ]
  },
  {
    slug: 'timeline',
    title: 'Timeline',
    section: 'Components',
    category: 'Data Display',
    order: 4,
    folder: 'timeline',
    description: 'Vertical sequence of events with connecting line + dot markers.',
    usage: `<Timeline>\n  <Timeline.Entry>\n    Jason pushed 3 commits\n    <time>2h ago</time>\n  </Timeline.Entry>\n</Timeline>`,
    notes: [
      'Renders as `<ol>` + `<li>` so activity feeds and audit logs stay semantic.',
      'Dot and connector line are both drawn on each entry from one `--k-timeline-x` variable (the dot radius), so they can\'t drift out of alignment.',
      'Drop a native `<time>` element inside an entry for the trailing timestamp — add `dateTime="..."` for machine-readable semantics.'
    ]
  },
  {
    slug: 'tree',
    title: 'Tree',
    section: 'Components',
    category: 'Data Display',
    order: 3,
    folder: 'tree',
    description: 'Composable tree view built from native `<details>` and `<summary>` primitives.',
    usage: `<Tree>\n  <Tree.Group open>\n    <Tree.GroupLabel>src</Tree.GroupLabel>\n    <Tree.GroupItems>\n      <Tree.Item>index.ts</Tree.Item>\n    </Tree.GroupItems>\n  </Tree.Group>\n</Tree>`,
    notes: [
      'State is native via the `open` attribute on `Tree.Group`.',
      'Nest `Tree.Group` inside `Tree.GroupItems` for deeper hierarchies.',
      'Add `virtual` to render nodes on demand via CSS `content-visibility` — same trade as List, and nodes remain findable in the DOM.'
    ]
  },
  {
    slug: 'status',
    title: 'Status',
    section: 'Components',
    category: 'Data Display',
    order: 4,
    folder: 'status',
    description: 'Inline status indicator with a colored dot prefix, usable with or without a label.',
    usage: '<Status variant="success">Online</Status>',
    notes: [
      'Dual-purpose: render with children for a dot + label, or without children for a bare dot. When used as a bare dot, supply `aria-label` so screen readers have something to announce — the same text is revealed as a tooltip on hover/focus so sighted users get it too.',
      'Variants mirror the semantic color tokens and match `Alert`: `success`, `warning`, `info`, `destructive`. Omit the variant for a neutral muted dot.',
      'The dot and gap are sized in `em`, so everything scales with the surrounding font-size — drop a Status inside a heading or a small footer and it follows.',
      'Pass `pulse` to animate a "ping" ring for live/loading states. Honors `prefers-reduced-motion` via the base stylesheet.'
    ]
  },
  {
    slug: 'meter',
    title: 'Meter',
    section: 'Components',
    category: 'Feedback',
    order: 3,
    folder: 'meter',
    description: 'Native `<meter>` wrapper for measurement values (disk quota, password strength, rating summary).',
    usage: '<Meter value={0.7} min={0} max={1} low={0.3} high={0.8} optimum={0.9} />',
    notes: [
      'Forwards every native `<meter>` attribute.',
      'Fill color reflects the value range: primary when in the optimum band, warning in the suboptimum band, destructive outside.'
    ]
  },
  {
    slug: 'prose',
    title: 'Prose',
    section: 'Components',
    category: 'Data Display',
    order: 5,
    folder: 'prose',
    description: 'Typography wrapper that styles nested HTML (markdown output, CMS content, article bodies).',
    usage: '<Prose><h1>Title</h1><p>Body...</p></Prose>',
    notes: [
      'Tune spacing, font, and heading weight via CSS variables: `--k-prose-spacing`, `--k-prose-font`, `--k-prose-heading-weight`.',
      'Only styles direct and nested standard elements; does not touch Kinu components used inside.',
      'First/last child margins are zeroed so the wrapper can drop into any layout without margin collapse.'
    ]
  },
  {
    slug: 'stack',
    title: 'Stack',
    section: 'Components',
    category: 'Layout',
    order: 0,
    folder: 'stack',
    description: 'Vertical flow layout — a flex column with a token-based gap.',
    usage: `<Stack gap="md">\n  <div>One</div>\n  <div>Two</div>\n</Stack>`,
    notes: [
      'CSS-only: renders a `<div k="stack">` with `display:flex;flex-direction:column`. Zero JavaScript.',
      'Set `gap` to a spacing-scale step (`0`, `xs`, `sm`, `md`, `lg`, `xl`); it maps to the `--k-space-*` tokens and defaults to `md`.',
      'Use `align` (cross-axis) and `justify` (main-axis) to position children.'
    ]
  },
  {
    slug: 'grid',
    title: 'Grid',
    section: 'Components',
    category: 'Layout',
    order: 2,
    folder: 'grid',
    description: 'Responsive auto-fit grid with a token-based gap — dashboards, card galleries.',
    usage: `<Grid gap="md" min="sm">\n  <Card>One</Card>\n  <Card>Two</Card>\n</Grid>`,
    notes: [
      'CSS-only: renders a `<div k="grid">` using `repeat(auto-fit, minmax(...))`. Zero JavaScript.',
      'By default it fits as many columns as will hold the `min` width (presets `xs`–`xl`, default `md` = 16rem); for any other width, set `--k-grid-min` on the Grid itself.',
      'Pass `cols={3}` for a fixed equal-column grid instead of the responsive behaviour.'
    ]
  },
  {
    slug: 'row',
    title: 'Row',
    section: 'Components',
    category: 'Layout',
    order: 4,
    folder: 'row',
    description: 'Horizontal flow layout — a flex row with a token-based gap.',
    usage: `<Row gap="sm" justify="between">\n  <strong>Title</strong>\n  <Button>Save</Button>\n</Row>`,
    notes: [
      'CSS-only: renders a `<div k="row">` with `display:flex`. The horizontal sibling of `Stack`. Zero JavaScript.',
      '`gap` (default `sm`), `align` (default `center`), and `justify` mirror the other layout primitives.',
      'Does not wrap by default. Pass `wrap` for chip rows and toolbars.'
    ]
  },
  {
    slug: 'rating',
    title: 'Rating',
    section: 'Components',
    category: 'Data Input',
    order: 13,
    folder: 'rating',
    description: 'Star rating built on a native range input.',
    usage: '<Rating name="score" defaultValue={3} />',
    notes: [
      'Zero JavaScript: a styled native `<input type="range">`. The fill follows the live value entirely in CSS: the thumb’s `box-shadow` paints the filled stars, masked into a star row.',
      'Keyboard-accessible and form-submittable natively: set `name` and a `defaultValue`, arrow keys adjust, and the value submits with the form. Label it like any input, with `Label` or `aria-label`.',
      'Its API is the native range: `max` sets the number of stars (default 5; read by CSS via Baseline-2025 typed `attr()`, older engines show 5), `defaultValue` / `value` the rating, `disabled` a non-interactive display (HTML has no read-only range). Use `step="any"` to show a fractional average. `size` (`sm`/`md`/`lg`) scales the stars.'
    ]
  },
  {
    slug: 'stepper',
    title: 'Stepper',
    section: 'Components',
    category: 'Data Display',
    order: 10,
    folder: 'stepper',
    description: 'Horizontal ordered steps with numbered markers and connectors.',
    usage: `<Stepper>\n  <li>Cart</li>\n  <li aria-current="step">Payment</li>\n  <li>Review</li>\n</Stepper>`,
    notes: [
      'Pure CSS: an `<ol>` whose `<li>` children are the steps, numbered with CSS counters and joined by connectors.',
      'Mark the current step with `aria-current="step"`. The steps before it show as complete. When they are all done, drop it and pass `complete`.',
      'Distinct from `Timeline` (vertical event feed) and `Progress` (continuous bar).'
    ]
  },
  {
    slug: 'indicator',
    title: 'Indicator',
    section: 'Components',
    category: 'Data Display',
    order: 11,
    folder: 'indicator',
    description: 'Corner overlay for notification counts or status dots.',
    usage: `<Indicator>\n  <Avatar alt="JM" />\n  <Badge variant="destructive">3</Badge>\n</Indicator>`,
    notes: [
      'Pure CSS: a `<span k="indicator">` that positions a `Badge` child (or a `[dot]`) at a corner of whatever it wraps — an Avatar, Button, icon, etc.',
      'Set `placement` (`top-end` default, `top-start`, `bottom-end`, `bottom-start`). Pass `dot` for a small status dot with no count.'
    ]
  },
  {
    slug: 'code',
    title: 'Code',
    section: 'Components',
    category: 'Data Display',
    order: 12,
    folder: 'code',
    description: 'Inline code and code blocks.',
    usage: `<Code>npm i kinu</Code>\n\n<pre><Code>{snippet}</Code></pre>`,
    notes: [
      'Renders `<code>`. Inside a `<pre>` it becomes a block that scrolls sideways, which is the standard HTML for a code block.',
      'No highlighter in core: pass pre-highlighted markup as children. `Prose` already styles nested `<pre><code>`.'
    ]
  },
  {
    slug: 'tags-input',
    title: 'Tags Input',
    section: 'Components',
    category: 'Data Input',
    order: 16,
    folder: 'tags-input',
    description: 'Tags and a text input that look and act like one field. Bring your own input; tags submit natively.',
    usage: `<TagsInput aria-label="Tags">
  {tags.map((t) => <TagsInput.Tag key={t} name="tags" value={t} onChange={() => remove(t)} />)}
  <Input form="" aria-label="Add a tag" onChange={(e) => { add(e.currentTarget.value); e.currentTarget.value = ''; }} />
</TagsInput>`,
    notes: [
      'State-free: you own the tag array. The root is a `<fieldset>`, so `disabled` natively disables the tags and the input together.',
      '`TagsInput.Tag` is a checked `<input type="checkbox" name value>` drawn as a Chip. Give every tag the same `name` and read `formData.getAll(name)`. Removing a tag unchecks it and fires a native `change`, so a Tag’s `onChange` means "remove me".',
      'Click or tap a tag to remove it, or focus it and press Backspace, Delete or Space. ←/→ move between tags, and Backspace or ← in the empty input focuses the last one. The keys are a default `onKeyDown`; passing your own replaces it.',
      'The text control is yours: `pattern`, `type`, `list` and so on work as usual, and `:user-invalid` turns the border red. Its native `change` (Enter or blur) is "add a tag".',
      'Set `form=""` on the input. It detaches the input from the surrounding form, so Enter adds a tag instead of submitting. It also leaves the input out of that form’s validation, so check "at least one tag" in app code.'
    ]
  },
];
