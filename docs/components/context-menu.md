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

### `ContextMenu`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `id?` | `string` | — | Optional ID for the context menu dialog. If not provided, one will be auto-generated. |

### `ContextMenuTrigger` → `decorates child`

### `ContextMenuContent` → `<dialog k="context-menu">`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `id?` | `string` | — | Override the auto-generated dialog ID. |
| `mobile?` | `'drawer'` | — | When set to `"drawer"`, renders as a bottom-sheet drawer on mobile (≤640px) while keeping context-menu behavior on larger screens. |

### `ContextMenuItem` (deprecated) → `<button k="item"> or <a k="item">`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `href?` | `string` | — | When provided, renders the item as an anchor element. |
| `selected?` | `boolean` | — | Marks the item as selected for styling. |
| `shortcut?` | `string` | — | Optional shortcut hint rendered on the trailing edge. |
| `destructive?` | `boolean` | — | Applies destructive styling to the item. |

## Notes

- The trigger decorates its child. Make actions available to keyboard users through a visible menu too.
- Set mobile="drawer" on ContextMenuContent for a bottom sheet on small screens.

---

_Source: `src/components/context-menu/index.tsx`_
