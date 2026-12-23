# List

Interactive selectable list with shared item styling.

## Usage

```tsx
import {List} from 'kinu';

<List>
  <List.Item selected>Inbox</List.Item>
  <List.Item>Drafts</List.Item>
</List>
```

## API

### `List` → `<div k="list">`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant?` | `'nav'` | — | Visual variant for the list. - `nav`: Uses accent colors for hover/focus/selected (sidebar-style). |

### `List.Item` → `<button k="item"> or <a k="item">`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `href?` | `string` | — | When provided, renders the item as an anchor element. |
| `selected?` | `boolean` | — | Marks the item as selected for styling. |
| `shortcut?` | `string` | — | Optional shortcut hint rendered on the trailing edge. |
| `destructive?` | `boolean` | — | Applies destructive styling to the item. |

### `List.Item.Field` → `<label k="item">`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `selected?` | `boolean` | — | Marks the row as selected for styling. |

## Notes

- Items render as `<button>` by default, or `<a>` when href is provided.
- Use variant="nav" for sidebar-style navigation with softer accent colors.
- Shares the same item styles as DropdownMenuItem and ComboboxOption.

---

_Source: `src/components/list/index.tsx`_
