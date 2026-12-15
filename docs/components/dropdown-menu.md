# Dropdown Menu

Command-driven dropdown built on top of `<dialog>`.

Menus stay anchored on mobile by default; use `mobile="drawer"` for a bottom sheet instead.

## Usage

```tsx
import {DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger} from 'kinu';

<DropdownMenu>
  <DropdownMenuTrigger><Button>Open</Button></DropdownMenuTrigger>
  <DropdownMenuContent>
    <DropdownMenuItem>Item</DropdownMenuItem>
  </DropdownMenuContent>
</DropdownMenu>
```

## Exports

| Name | Description | Rendered HTML |
| --- | --- | --- |
| DropdownMenu | Dropdown menu | — |
| DropdownMenuTrigger | Menu trigger | — |
| DropdownMenuContent | Menu content | — |
| DropdownMenuItem | Menu item | Alias of Item |

## Props

### DropdownMenuProps

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| id | `string` | — | Optional ID for the dropdown content. If not provided, one will be auto-generated. |

### DropdownMenuContentProps

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| id | `string` | — | Override the auto-generated dialog ID. |
| command | `string` | 'close' | Command dispatched when the dialog receives the command event. |
| commandFor | `string` | — | Target dialog identifier for the command dispatch. |
| to | `"left"` | — | Align the menu panel to the trigger's left or right edge. |
| mobile | `"drawer"` | — | When set to `"drawer"`, renders as a bottom-sheet drawer on mobile (≤640px)
while keeping menu behavior on larger screens. |

## Notes

- On mobile (≤640px), menus default to larger, rounded floating panels with touch-friendly action rows. Colors and elevation follow the active theme, including claw.
- An explicit `data-kinu-density` setting continues to control row density.

- Menu items render as `<button>` elements by default.
- Automatically closes when an item dispatches the close command.
- Set `mobile="drawer"` on `DropdownMenuContent` to adapt to a bottom-sheet on narrow viewports (≤640px).

---

_Source: `src/components/dropdown-menu/index.tsx`

### Submenus

Nest a `DropdownMenu` inside the menu content and use an `Item` as its trigger.
Give the nested `DropdownMenuContent` an `aria-label` matching the trigger.
On mobile, tapping that header or the area outside the submenu returns to the
previous menu. Choosing an action closes the stack.

For a two-line mobile row, put the label and a `<small>` description inside
a single span. An item with `aria-checked="true"` gets a trailing checkmark.
The Share example uses both to show the current link access setting.
