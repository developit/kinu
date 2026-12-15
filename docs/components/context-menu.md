# Context Menu

Right-click context menu powered by the native dialog element.

Menus stay anchored on mobile by default; use `mobile="drawer"` for a bottom sheet instead.

## Usage

```tsx
import {ContextMenu, ContextMenuContent, ContextMenuItem, ContextMenuTrigger} from 'kinu';

<ContextMenu>
  <ContextMenuTrigger>Right click this area</ContextMenuTrigger>
  <ContextMenuContent>
    <ContextMenuItem>Copy</ContextMenuItem>
  </ContextMenuContent>
</ContextMenu>
```

## Exports

| Name | Description | Rendered HTML |
| --- | --- | --- |
| ContextMenuTrigger | Menu trigger | — |
| ContextMenu | Right-click menu | — |
| ContextMenuContent | Menu content | — |
| ContextMenuItem | Menu item | Alias of Item |

## Props

### ContextMenuProps

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| id | `string` | — | Optional ID for the context menu dialog. If not provided, one will be auto-generated. |

### ContextMenuContentProps

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| id | `string` | — | Override the auto-generated dialog ID. |
| mobile | `"drawer"` | — | When set to `"drawer"`, renders as a bottom-sheet drawer on mobile (≤640px)
while keeping context-menu behavior on larger screens. |

## Notes

- On mobile (≤640px), menus default to larger, rounded floating panels with touch-friendly action rows. Colors and elevation follow the active theme, including claw.
- An explicit `data-kinu-density` setting continues to control row density.

- Installs the commands polyfill when rendered.
- Menu content is focus-trapped via `<dialog>`.
- Set `mobile="drawer"` on `ContextMenuContent` to render as a bottom-sheet on narrow viewports (≤640px).

---

_Source: `src/components/context-menu/index.tsx`

### Submenus

Nest a `DropdownMenu` inside the menu content and use an `Item` as its trigger.
Give the nested `DropdownMenuContent` an `aria-label` matching the trigger.
On mobile, tapping that header or the area outside the submenu returns to the
previous menu. Choosing an action closes the stack.
