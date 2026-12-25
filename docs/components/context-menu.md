# Context Menu

Right-click context menu powered by the native dialog element.

## Usage

```tsx
import {Button, ContextMenu, ContextMenuContent, ContextMenuTrigger, Item} from 'kinu';

<ContextMenu>
  <ContextMenuTrigger><Button>Right click here</Button></ContextMenuTrigger>
  <ContextMenuContent><Item>Copy</Item></ContextMenuContent>
</ContextMenu>
```

## API

### ContextMenu

Provides context without rendering an element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `id?` | `string` | — | Optional ID for the context menu dialog. If not provided, one will be auto-generated. |

### ContextMenu.Item, ContextMenuItem (deprecated)

Renders a `<button>` by default, or an `<a>` when `href` is provided.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `href?` | `string` | — | When provided, renders the item as an anchor element. |
| `selected?` | `boolean` | — | Marks the item as selected for styling. |
| `shortcut?` | `string` | — | Optional shortcut hint rendered on the trailing edge. |
| `destructive?` | `boolean` | — | Applies destructive styling to the item. |

### ContextMenu.Item.Field

Renders a `<label>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `selected?` | `boolean` | — | Marks the row as selected for styling. |

### ContextMenuTrigger

Decorates its child. Pass a single element that accepts the forwarded props.

### ContextMenuContent

Renders a `<dialog>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `id?` | `string` | — | Override the auto-generated dialog ID. |
| `mobile?` | `'drawer'` | — | When set to `"drawer"`, renders as a bottom-sheet drawer on mobile (≤640px) while keeping context-menu behavior on larger screens. |

## Notes

- The trigger decorates its child. Make actions available to keyboard users through a visible menu too.
- Set mobile="drawer" on ContextMenuContent for a bottom sheet on small screens.
- On phones (≤640px) the menu opens over what was tapped, with large rows. An explicit `data-kinu-density` still controls row density.
- For a submenu, nest a `DropdownMenu` and use an `Item` as its trigger. It opens beside the item on desktop and over it on phones, where the content's `aria-label` becomes a title row that goes back. Picking an item closes every level.
- An item with `aria-checked="true"` gets a checkmark, and a `<small>` inside an item becomes a second line.

---

_Source: `src/components/context-menu/index.tsx`_
