# Dropdown Menu

Command-driven dropdown built on top of `<dialog>`.

## Usage

```tsx
import {Button, Checkbox, DropdownMenu, DropdownMenuContent, DropdownMenuTrigger, Item} from 'kinu';

<DropdownMenu>
  <DropdownMenuTrigger><Button>Actions</Button></DropdownMenuTrigger>
  <DropdownMenuContent>
    <Item href="/settings">Settings</Item>
    <Item.Field><Checkbox name="alerts" /> Alerts</Item.Field>
  </DropdownMenuContent>
</DropdownMenu>
```

## API

### DropdownMenu

Renders a `<span>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `id?` | `string` | — | Optional ID for the dropdown content. If not provided, one will be auto-generated. |

### DropdownMenuTrigger

Decorates its child. Pass a single element that accepts the forwarded props.

### DropdownMenuContent

Renders a `<dialog>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `id?` | `string` | — | Override the auto-generated dialog ID. |
| `command?` | `string` | 'close' | Command dispatched when the dialog receives the command event. |
| `commandFor?` | `string` | — | Target dialog identifier for the command dispatch. |
| `to?` | `'left'` | — | Align the menu panel to the trigger's left or right edge. |
| `mobile?` | `'drawer'` | — | When set to `"drawer"`, renders as a bottom-sheet drawer on mobile (≤640px) while keeping menu behavior on larger screens. |

### DropdownMenuItem (deprecated)

Renders a `<button>` by default, or an `<a>` when `href` is provided.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `href?` | `string` | — | When provided, renders the item as an anchor element. |
| `selected?` | `boolean` | — | Marks the item as selected for styling. |
| `shortcut?` | `string` | — | Optional shortcut hint rendered on the trailing edge. |
| `destructive?` | `boolean` | — | Applies destructive styling to the item. |

## Notes

- Menu items render as `<button>` elements by default.
- Automatically closes when an item dispatches the close command.
- Set `mobile="drawer"` on `DropdownMenuContent` to adapt to a bottom-sheet on narrow viewports (≤640px).

---

_Source: `src/components/dropdown-menu/index.tsx`_
