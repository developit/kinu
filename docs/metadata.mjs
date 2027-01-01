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
    description: 'Alias of Dialog for urgent decisions. Provides context without rendering an element. Supply accessible alert semantics on AlertDialogContent.',
    usage: `<AlertDialog>
  <DialogTrigger><Button>Reset</Button></DialogTrigger>
  <AlertDialogContent role="alertdialog" aria-label="Reset settings?" aria-describedby="warning">
    <p id="warning">Unsaved settings will be lost.</p>
    <DialogClose><Button>Cancel</Button></DialogClose>
    <Button variant="destructive" onClick={() => location.reload()}>Reset</Button>
  </AlertDialogContent>
</AlertDialog>`,
    notes: [
      'Open and close it with DialogTrigger and DialogClose.',
      'Unlike Dialog, an alert does not close on an outside click. Escape still closes it. Set `closedby="any"` on its content to allow it.'
    ]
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
      'Wrap several avatars in `<AvatarGroup>` to get the overlapping stacked layout.'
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
    usage: `<Chip>Preact<ChipButton aria-label="Copy tag" onClick={() => navigator.clipboard.writeText("Preact")}>⧉</ChipButton></Chip>`,
    notes: [
      'Buttons can\'t nest, so give a chip either `onClick` or a `ChipButton`, not both.',
      'ChipButton is a real `<button>`; give it an `aria-label` that names what it acts on.',
      'Use the selected attribute to mark a chip as active.',
      'ChipButton automatically spans the full height and hugs the rounded edge.'
    ]
  },
  {
    slug: 'breadcrumb',
    title: 'Breadcrumb',
    section: 'Components',
    category: 'Navigation',
    order: 2,
    folder: 'breadcrumb',
    description: 'Styles a plain list of links as a breadcrumb trail.',
    usage: `<Breadcrumb aria-label="Breadcrumb">\n  <ol>\n    <li><a href="/">Home</a></li>\n    <li aria-current="page">Settings</li>\n  </ol>\n</Breadcrumb>`,
    notes: [
      'Put an `<ol>` inside. Links can be plain or from your router.'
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
      'Prefer the named Item import in menus. ItemField keeps embedded controls from dismissing the menu on click.',
      '`<ItemField>` renders as `<label>` so the whole row acts as the click target for a nested form control — drop a `<Checkbox>`, `<Switch>`, `<Radio>`, `<Input>`, `<Slider>`, etc. inside it.'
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
      'Supports size attributes (sm, lg, icon) controlled purely with CSS.'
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
    description: 'Text suggestions filtered as you type. Read ComboboxInput onInput.',
    usage: `<Combobox>
  <ComboboxInput aria-label="City" name="city" placeholder="Find a city" />
  <ComboboxList>
    <Item>Hamilton</Item>
    <Item>Toronto</Item>
  </ComboboxList>
</Combobox>`,
    notes: [
      'Focus opens the list. Typing filters items. Selecting an item copies its value or text into the input and dispatches a bubbling input event.',
      'Read e.currentTarget.value in onInput on ComboboxInput. Use Select when arbitrary text is invalid.',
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
  <ListboxInput aria-label="Filter fruit" />
  <ListboxList><Item>Apple</Item><Item>Pear</Item></ListboxList>
</Listbox>`,
    notes: [
      'Selection is developer-controlled via the selected attribute on options.',
      'Shares filtering logic with Combobox via the filterItems utility.',
      'Unlike Combobox, the list is always visible with no dialog or popover.',
      'Enter in the input runs the first match, and the arrow keys move through the rest.',
      'Put it directly inside `DialogContent` for a command palette.'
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
  <DialogTrigger><Button>Delete project</Button></DialogTrigger>
  <DialogContent aria-labelledby="confirm-title">
    <h2 id="confirm-title">Delete this project?</h2>
    <DialogClose><Button variant="outline">Cancel</Button></DialogClose>
    <form method="dialog">
      <Button type="submit" variant="destructive" value="delete">Delete</Button>
    </form>
  </DialogContent>
</Dialog>`,
    notes: [
      'Use DialogTrigger to open the modal. Dialog itself supplies the shared ID and renders no element.',
      'Put native dialog props such as onClose on DialogContent. With method="dialog", inspect event.currentTarget.returnValue on close. A form submission closes the dialog without sending a network request.',
      'For programmatic control on Preact 11, put a ref on DialogContent and call showModal() or close(). The native open attribute alone does not guarantee modality.'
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
      'Attach DrawerClose to any element that should dismiss.',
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
    <ItemField><Checkbox name="alerts" /> Alerts</ItemField>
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
      'Left and Right move between items, and with a menu open they open the next one. Down opens an item’s menu, and Escape closes it. The bar is one Tab stop.'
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
      'Left and Right move between links, and with a menu open they go on to the next one. Down opens a link’s menu. Every link is still a Tab stop.'
    ]
  },
  {
    slug: 'pagination',
    title: 'Pagination',
    section: 'Components',
    category: 'Navigation',
    order: 5,
    folder: 'pagination',
    description: 'Styles a plain list of links or buttons as page navigation.',
    usage: `<Pagination aria-label="Pages">\n  <ul>\n    <li><a href="?page=1" aria-current="page">1</a></li>\n    <li><a href="?page=2">2</a></li>\n  </ul>\n</Pagination>`,
    notes: [
      'Use links, or `<button type="button">` when the page changes without a new URL.',
      'Set `aria-current="page"` on the active one.'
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
      'Use CSS to customize overflow.',
      '`stick` starts at the bottom and stays there as content grows, until the user scrolls up. It is CSS only. Wrap the content in a single element, since the scroll box is a reversed flex column.'
    ]
  },
  {
    slug: 'split',
    title: 'Split',
    section: 'Components',
    category: 'Layout',
    order: 4,
    folder: 'split',
    description: 'Two panes with a divider you can drag or move with the arrow keys.',
    usage: `<Split style={{height: '16rem'}}>
  <aside>Files</aside>
  <SplitHandle aria-label="Resize files" defaultValue={20} onChange={(e) => localStorage.setItem('split', e.currentTarget.value)} />
  <main>Editor</main>
</Split>`,
    notes: [
      'SplitHandle is a native range input laid over the panes, so it also takes `name`, `disabled` and `ref`. Double-click returns it to `defaultValue`.',
      'Set `--k-split-start` and `--k-split-end` on Split to the least width each pane keeps (10rem by default). Position 0 to 100 covers the space between those limits, so a saved position fits any window.',
      'Give Split a height. The panes sit side by side; put one Split inside another for more than two.',
      'Leave out the handle and one pane, and the other fills the space.',
      'For server rendering, also set `--k-split` on Split to the starting position, so the panes don\'t move when the page loads.'
    ]
  },
  {
    slug: 'swipe-item',
    title: 'Swipe Item',
    section: 'Components',
    category: 'Data Display',
    order: 3,
    folder: 'swipe-item',
    description: 'A row you swipe sideways to act on, by touch.',
    usage: `<SwipeItem>
  <Item href="/mail/1">Weekly report</Item>
  <SwipeAction onClick={() => alert('Archived')}>Archive</SwipeAction>
</SwipeItem>`,
    notes: [
      'Put the row in one element, with a SwipeAction after it, before it, or both. Let go with more than half of one in view and that button is clicked. The row slides back either way.',
      'Actions are ordinary buttons, so Tab and screen readers reach them. If the row already has the same buttons, give the actions `tabIndex={-1}` and `aria-hidden`.',
      'A mouse can\'t swipe, so offer the same action in the row or in a menu. A swipe is easy to make by accident, so let people undo it.',
      'Each action is 12rem wide, or 60% of the row if that is less. Style it with `class`.'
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
      'Announced as a separator. Add aria-hidden="true" when it is only decoration.'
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
      'Tab stops once, on the selected tab, so keep one tab selected. Tabs without `aria-selected` are all Tab stops.',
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
    usage: `<List>\n  <Item selected>Inbox</Item>\n  <Item>Drafts</Item>\n</List>`,
    notes: [
      'The list is one Tab stop, and arrow keys move between items.',
      'Use variant="nav" for sidebar-style navigation with softer accent colors.',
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
  <Label>Email <Input type="email" name="email" required /></Label>
  <FieldDescription>Use your work email.</FieldDescription>
</Field>`,
    notes: [
      'Nests the control inside `Label` so native `<label>` implicit association handles pairing — no `id`/`htmlFor` plumbing needed.',
      'Screen readers read `FieldDescription` with the control when it takes focus. To use something else, set `aria-describedby` on the control.',
      'The label turns destructive once a control in the field is `:user-invalid`, or has the `invalid` attribute (for server-side errors).',
      '`FieldError` stays hidden until then, and has `role="alert"` so assistive tech announces it when it appears. To show an error from your server, set `invalid` on the control.'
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
    usage: `<Timeline>\n  <TimelineEntry>\n    Jason pushed 3 commits\n    <time>2h ago</time>\n  </TimelineEntry>\n</Timeline>`,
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
    usage: `<Tree>\n  <TreeGroup open>\n    <TreeGroupLabel>src</TreeGroupLabel>\n    <TreeGroupItems>\n      <TreeItem>index.ts</TreeItem>\n    </TreeGroupItems>\n  </TreeGroup>\n</Tree>`,
    notes: [
      'State is native via the `open` attribute on `TreeGroup`.',
      'Nest `TreeGroup` inside `TreeGroupItems` for deeper hierarchies.',
      'Up and Down move between the rows on show. Right opens a group, and Left closes it or goes out to the one around it.'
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
      'Always five stars. Otherwise its API is the native range: `defaultValue` / `value` the rating, `disabled` a non-interactive display (HTML has no read-only range). Use `step="any"` to show a fractional average. `size` (`sm` or `lg`) scales the stars.'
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
  <TagsInputTag name="tags" value="design" onChange={() => alert('Remove design')} />
  <Input form="" aria-label="Add a tag" onChange={(e) => alert('Add ' + e.currentTarget.value)} />
</TagsInput>`,
    notes: [
      'State-free: you own the tag array. The root is a `<fieldset>`, so `disabled` natively disables the tags and the input together.',
      '`TagsInputTag` is a checked `<input type="checkbox" name value>` drawn as a Chip. Give every tag the same `name` and read `formData.getAll(name)`. Removing a tag unchecks it and fires a native `change`, so a Tag’s `onChange` means "remove me".',
      'Click or tap a tag to remove it, or focus it and press Backspace, Delete or Space. ←/→ move between tags, and Backspace or ← in the empty input focuses the last one. The keys are a default `onKeyDown`; passing your own replaces it.',
      'The text control is yours: `pattern`, `type` and so on work as usual, and `:user-invalid` turns the border red. Its native `change` (Enter or blur) is "add a tag".',
      'Set `form=""` on the input. It detaches the input from the surrounding form, so Enter adds a tag instead of submitting. It also leaves the input out of that form’s validation, so check "at least one tag" in app code.'
    ]
  },
];
