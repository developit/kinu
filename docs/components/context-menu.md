# Context Menu

Right-click context menu powered by the native dialog element.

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
| ContextMenu | Right-click menu | — |
| ContextMenuTrigger | Menu trigger | — |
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

### Static Shortcuts

- `ContextMenu.Item = Item`

## Notes

- Installs the commands polyfill when rendered.
- Menu content is focus-trapped via `<dialog>`.
- Set `mobile="drawer"` on `ContextMenuContent` to render as a bottom-sheet on narrow viewports (≤640px).
- On phones (≤640px) the menu opens over what was tapped, with large rows. An explicit `data-kinu-density` still controls row density.
- For a submenu, nest a `DropdownMenu` and use an `Item` as its trigger. It opens beside the item on desktop and over it on phones, where the content's `aria-label` becomes a title row that goes back. Picking an item closes every level.
- An item with `aria-checked="true"` gets a checkmark, and a `<small>` inside an item becomes a second line.

---

_Source: `src/components/context-menu/index.tsx`
