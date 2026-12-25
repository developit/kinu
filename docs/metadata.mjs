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
    description: 'Alias of Dialog for urgent decisions. Provides context without rendering an element. Supply accessible alert semantics on Dialog.Content.',
    usage: `<AlertDialog>
  <Dialog.Trigger><Button>Reset</Button></Dialog.Trigger>
  <Dialog.Content role="alertdialog" aria-label="Reset settings?" aria-describedby="warning">
    <p id="warning">Unsaved settings will be lost.</p>
    <Dialog.Close><Button>Cancel</Button></Dialog.Close>
    <Button variant="destructive" onClick={() => location.reload()}>Reset</Button>
  </Dialog.Content>
</AlertDialog>`,
    notes: [
      'Use Dialog.Trigger, Dialog.Content and Dialog.Close inside AlertDialog. The AlertDialog type only exposes the root.',
      'Unlike Dialog, an alert does not close on an outside click. Escape still closes it. Set `closedby="any"` on its content to allow it.'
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
    usage: `<Chip>Preact<Chip.Button aria-label="Copy tag" onClick={() => navigator.clipboard.writeText("Preact")}>⧉</Chip.Button></Chip>`,
    notes: [
      'Buttons can\'t nest, so give a chip either `onClick` or a `Chip.Button`, not both.',
      'Chip.Button is a real `<button>`; give it an `aria-label` that names what it acts on.',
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
      'Items are out of the Tab order: the list or menu around them moves focus with the arrow keys. Use a Button for a lone action.',
      'The same component works in every list-like context: List, Listbox, DropdownMenu, ContextMenu, Combobox.',
      'Prefer the named Item import in menus. Item.Field keeps embedded controls from dismissing the menu on click.',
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
      'Use for actions or pass `href` for navigation.',
    usage: '<Button variant="outline">Action</Button>',
    notes: [
      'Buttons default to type="button". Set type="submit" for form submission. Pair loading with disabled to prevent keyboard activation too.',
      'Supports size attributes (sm, md, lg, icon) controlled purely with CSS.'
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
    notes: ['Wraps a `<div>` and exposes padding control via attributes.']
  },
  {
    slug: 'carousel',
    title: 'Carousel',
    section: 'Components',
    category: 'Data Display',
    order: 6,
    folder: 'carousel',
    description: 'Scroll snapping carousel with previous/next helpers.',
    usage: `<Carousel>\n  <CarouselContent>\n    <CarouselItem>Slide</CarouselItem>\n  </CarouselContent>\n  <CarouselPrevious>Previous</CarouselPrevious>\n  <CarouselNext>Next</CarouselNext>\n</Carousel>`,
    notes: [
      'Leverages CSS scroll snap for buttery momentum.',
      'Content remains fully declarative.',
      'Label the parts: `role="region"` and `aria-label` on CarouselContent, `aria-label` on the previous and next buttons.',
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
      'For a mixed checkbox, set the indeterminate property on the input and supply your own mixed-state styling.'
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
    usage: `<Collapsible open>Extra details</Collapsible>`,
    notes: [
      'Renders a details element with an empty summary inserted on mount. Supply open from your app. Use Accordion for a visible summary.'
    ]
  },
  {
    slug: 'combobox',
    title: 'Combobox',
    section: 'Components',
    category: 'Data Input',
    order: 7,
    folder: 'combobox',
    description: 'Text suggestions filtered as you type. Read Combobox.Input onInput.',
    usage: `<Combobox>
  <Combobox.Input aria-label="City" name="city" placeholder="Find a city" />
  <Combobox.List>
    <Item>Hamilton</Item>
    <Item>Toronto</Item>
  </Combobox.List>
</Combobox>`,
    notes: [
      'Focus opens the list. Typing filters items. Selecting an item copies its value or text into the input and dispatches a bubbling input event.',
      'Read e.currentTarget.value in onInput on Combobox.Input. Use Select when arbitrary text is invalid.',
      'Announces its options to screen readers as a combobox with a listbox. Label both with aria-label.'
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
    usage: `<Listbox>
  <Listbox.Input aria-label="Filter fruit" />
  <Listbox.List><Item>Apple</Item><Item>Pear</Item></Listbox.List>
</Listbox>`,
    notes: [
      'Selection is developer-controlled via the selected attribute on options.',
      'Shares filtering logic with Combobox via the filterItems utility.',
      'Unlike Combobox, the list is always visible with no dialog or popover.',
      'Compose with Dialog to build a command palette.'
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
    usage: `<ContextMenu>
  <ContextMenuTrigger><Button>Right click here</Button></ContextMenuTrigger>
  <ContextMenuContent><Item>Copy</Item></ContextMenuContent>
</ContextMenu>`,
    notes: [
      'The trigger decorates its child. Make actions available to keyboard users through a visible menu too.',
      'Set mobile="drawer" on ContextMenuContent for a bottom sheet on small screens.',
      'On phones (≤640px) the menu opens over what was tapped, with large rows. An explicit `data-kinu-density` still controls row density.',
      'For a submenu, nest a `DropdownMenu` and use an `Item` as its trigger. It opens beside the item on desktop and over it on phones, where the content\'s `aria-label` becomes a title row that goes back. Picking an item closes every level.',
      'An item with `aria-checked="true"` gets a checkmark, and a `<small>` inside an item becomes a second line.'
    ]
  },
  {
    slug: 'file-input',
    title: 'File Input',
    section: 'Components',
    category: 'Data Input',
    order: 8,
    folder: 'file-input',
    description: 'Native file input with a styled button for selecting local files.',
    usage: '<FileInput aria-label="Photo" accept="image/*" />',
    notes: [
      'Sets type="file" for you and forwards all native input props.',
      'Use the accept prop to restrict selectable file types.',
      'Use capture="user" or capture="environment" to invoke the camera on mobile.'
    ]
  },
  {
    slug: 'color-input',
    title: 'Color Input',
    section: 'Components',
    category: 'Data Input',
    order: 7,
    folder: 'color-input',
    description: 'Styled color swatch input that opens the native OS color picker.',
    usage: '<ColorInput aria-label="Color" />',
    notes: [
      'Sets type="color" for you and forwards all native input props.',
      'Pairs naturally with `Input` inside an `InputGroup` to show an editable hex value alongside the swatch.',
    ]
  },
  {
    slug: 'date-input',
    title: 'Date Input',
    section: 'Components',
    category: 'Data Input',
    order: 8,
    folder: 'date-input',
    description: 'Styled date field that opens the native date picker.',
    usage: '<DateInput aria-label="Date" />',
    notes: [
      'Sets type="date" for you and forwards all native input props.'
    ]
  },
  {
    slug: 'time-input',
    title: 'Time Input',
    section: 'Components',
    category: 'Data Input',
    order: 9,
    folder: 'time-input',
    description: 'Styled time input that shares the same foundation as Date Input.',
    usage: '<TimeInput aria-label="Time" />',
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
    usage: `<Dialog>
  <Dialog.Trigger><Button>Delete project</Button></Dialog.Trigger>
  <Dialog.Content aria-labelledby="confirm-title">
    <h2 id="confirm-title">Delete this project?</h2>
    <Dialog.Close><Button variant="outline">Cancel</Button></Dialog.Close>
    <form method="dialog">
      <Button type="submit" variant="destructive" value="delete">Delete</Button>
    </form>
  </Dialog.Content>
</Dialog>`,
    notes: [
      'Use Dialog.Trigger to open the modal. Dialog itself supplies the shared ID and renders no element.',
      'Put native dialog props such as onClose on Dialog.Content. With method="dialog", inspect event.currentTarget.returnValue on close. A form submission closes the dialog without sending a network request.',
      'For programmatic control on Preact 11, put a ref on Dialog.Content and call showModal() or close(). The native open attribute alone does not guarantee modality.'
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
    usage: `<Drawer>
  <DrawerTrigger><Button>Details</Button></DrawerTrigger>
  <DrawerContent aria-label="Details">
    <p>More information</p>
    <DrawerClose><Button>Close</Button></DrawerClose>
  </DrawerContent>
</Drawer>`,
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
    usage: `<DropdownMenu>
  <DropdownMenuTrigger><Button>Actions</Button></DropdownMenuTrigger>
  <DropdownMenuContent>
    <Item href="/settings">Settings</Item>
    <Item.Field><Checkbox name="alerts" /> Alerts</Item.Field>
  </DropdownMenuContent>
</DropdownMenu>`,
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
    description: 'Text input with size and invalid states handled in CSS.',
    usage: '<Input aria-label="Email" placeholder="Email" type="email" />',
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
  <Input aria-label="Search" placeholder="Search" />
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
    notes: [
      'Put a `DropdownMenu` around an item to give it a menu.',
      'Left and Right move between items, and with a menu open they open the next one. Down opens an item’s menu, and Escape closes it.'
    ]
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
      'Ideal for top-level navigation bars.',
      'Left and Right move between links, and Down opens the menu of a link inside a `DropdownMenu`. Every link is still a Tab stop.'
    ]
  },
  {
    slug: 'pagination',
    title: 'Pagination',
    section: 'Components',
    category: 'Navigation',
    order: 5,
    folder: 'pagination',
    description: 'Page navigation using button controls.',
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
    usage: `<Popover>
  <PopoverTrigger><Button>Details</Button></PopoverTrigger>
  <PopoverContent aria-label="Details">
    <p>More information</p>
    <PopoverClose><Button>Close</Button></PopoverClose>
  </PopoverContent>
</Popover>`,
    notes: [
      'Use PopoverTrigger and PopoverContent as named imports.',
      'Set `mobile="drawer"` on PopoverContent to render as a bottom-sheet drawer on small screens (≤640px). It takes `--k-drawer-height` for a detent and `--k-theme-color` for the browser chrome at full height, same as Drawer.',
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
    usage: '<Progress aria-label="Upload" value={60} max={100} />',
    notes: [
      'Wraps the native `<progress>` element for semantics.',
      'Omit value for an indeterminate progress bar.'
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
    usage: '<ProgressRing aria-label="Download" value={60} max={100} />',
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
    usage: `<RadioGroup>\n  <label><Radio name="plan" value="basic" /> Basic</label>\n  <label><Radio name="plan" value="pro" /> Pro</label>\n</RadioGroup>`,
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
    description: 'Vertically scrolling container.',
    usage: `<ScrollArea style={{height: '200px'}}><div>Long content</div></ScrollArea>`,
    notes: [
      'Set a height or max-height to constrain the scroll area.',
      'If nothing inside can take focus, add `tabIndex={0}`, `role="region"` and an `aria-label` so it scrolls from the keyboard in Safari, which other browsers do by themselves.',
      'Use CSS to customize overflow.'
    ]
  },
  {
    slug: 'select',
    title: 'Select',
    section: 'Components',
    category: 'Data Input',
    order: 4,
    folder: 'select',
    description: 'Native select with option children.',
    usage: `<Select aria-label="Quantity">\n  <option>One</option>\n</Select>`,
    notes: [
      'Leverages the platform picker on touch devices; where `appearance: base-select` is supported, Kinu themes the picker, opens it with the selected option over the control and uses large rows on phones.',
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
    description: 'Horizontal divider.',
    usage: '<Separator />',
    notes: [
      'Use role="separator" for a meaningful boundary or aria-hidden="true" for decoration.'
    ]
  },
  {
    slug: 'sheet',
    title: 'Sheet',
    section: 'Components',
    category: 'Actions',
    order: 9,
    folder: 'sheet',
    description: 'Right-side overlay panel.',
    usage: `<Sheet>
  <SheetTrigger><Button>Details</Button></SheetTrigger>
  <SheetContent aria-label="Details">
    <p>More information</p>
    <SheetClose><Button>Close</Button></SheetClose>
  </SheetContent>
</Sheet>`,
    notes: [
      'Sheet opens from the right. Use Drawer for a bottom panel.',
      'SheetClose attaches the close command to any child element.',
      'On touch devices the sheet is swipeable — swipe it back toward the edge it came from to dismiss. The gesture is native CSS scroll-snapping, so momentum and snap-back come from the browser.',
      'SheetContent wraps its children in a panel inside the scrollable dialog. Use descendant selectors when styling the contents.'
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
    usage: `<>
  <SidebarTrigger commandFor="app-sidebar">Toggle</SidebarTrigger>
  <Sidebar id="app-sidebar"><nav><a href="/">Home</a></nav></Sidebar>
</>`,
    notes: [
      'Renders a `<dialog>` so it can slide in as a modal on small screens.',
      'Match SidebarTrigger commandFor to the Sidebar id.',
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
    usage: '<Spinner role="img" aria-label="Loading" />',
    notes: [
      'Wraps a `<span>` and animates purely in CSS.',
      'Give it `role="img"` and an `aria-label`, or `aria-hidden` beside text that already says it.',
      'Keeps turning under `prefers-reduced-motion`, since a stopped spinner reads as a hang.',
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
      'Set borderRadius in style for a pill shape.'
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
    usage: '<Slider aria-label="Volume" min={0} max={100} value={50} />',
    notes: [
      'Wraps `<input type="range">` for seamless form integration.',
      'Read the number via event.currentTarget.valueAsNumber.'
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
    usage: '<Switch aria-label="Notifications" />',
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
    description: 'Native table with bordered cells and shaded headers.',
    usage: `<Table>
  <thead><tr><th scope="col">City</th></tr></thead>
  <tbody><tr><td>Hamilton</td></tr></tbody>
</Table>`,
    notes: [
      'Uses native `<table>` markup so semantics stay intact.',
      'For a sticky header, give the scroll container a max-height and overflow: auto, then style the header cells with position: sticky and top: 0. The stylesheet has a [sticky] selector but Table has no typed sticky prop.'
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
    usage: `<>
  <TabList aria-label="Settings">
    <Tab id="account" aria-selected="true" aria-controls="profile">Account</Tab>
    <Tab id="billing" aria-selected="false" aria-controls="plan">Billing</Tab>
  </TabList>
  <TabPanel id="profile" aria-labelledby="account">Profile</TabPanel>
  <TabPanel id="plan" aria-labelledby="billing" hidden>Plan</TabPanel>
</>`,
    notes: [
      'Sets the tab roles for you. Arrow keys move focus between tabs, and Enter or Space chooses one.',
      'Selection is yours: on click, update aria-selected and the hidden state of the matching panel.'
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
      'The list is one Tab stop, and arrow keys move between items.',
      'Use variant="nav" for sidebar-style navigation with softer accent colors.',
      'Add `virtual` for very long lists. Rows render on demand with CSS `content-visibility` and stay in the DOM, so find-in-page and assistive tech still reach them.',
      'Use Item for rows in lists, menus and comboboxes.'
    ]
  },
  {
    slug: 'textarea',
    title: 'Textarea',
    section: 'Components',
    category: 'Data Input',
    order: 10,
    folder: 'textarea',
    description: 'Native multiline text input.',
    usage: '<Textarea aria-label="Notes" rows={4} placeholder="Write here" />',
    notes: [
      'Use rows for initial height and CSS resize for user resizing. The stylesheet supports [autosize] but the public TypeScript props omit it.'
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
    usage: `<Toggle pressed>Bold</Toggle>`,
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
    description: 'CSS tooltip using the title attribute.',
    usage: `<Tooltip title="Save changes" side="bottom"><Button>Save</Button></Tooltip>`,
    notes: [
      'Set side to top, right, bottom or left. Give the control its own accessible name.',
      'On touch, hold for 500ms to show the tooltip and lift to dismiss it.'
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
    description: 'Mount ToastContainer once and call toast.show(content, options).',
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
    usage: `<Field>
  <Field.Label>Email <Input type="email" name="email" aria-describedby="hint" required /></Field.Label>
  <Field.Description id="hint">Use your work email.</Field.Description>
</Field>`,
    notes: [
      'Nests the control inside `Field.Label` so native `<label>` implicit association handles pairing — no `id`/`htmlFor` plumbing needed.',
      '`Field.Label` is an alias of `Label`, so the regular label styles and props apply.',
      'The label turns destructive once a control in the field is `:user-invalid`, or has the `invalid` attribute (for server-side errors).',
      '`Field.Error` stays hidden until then, and has `role="alert"` so assistive tech announces it when it appears. To show an error from your server, set `invalid` on the control.'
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
    usage: '<OTPInput aria-label="Verification code" maxLength={6} />',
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
      'Dual-purpose: render with children for a dot + label, or without children for a bare dot. When used as a bare dot, supply `role="img"` and an `aria-label` so screen readers have something to announce — the same text is revealed as a tooltip on hover/focus so sighted users get it too.',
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
    usage: '<Meter aria-label="Capacity" value={0.7} min={0} max={1} low={0.3} high={0.8} optimum={0.9} />',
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
  }
];
