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

### List

Renders a `<div>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant?` | `'nav'` | — | Visual variant for the list. - `nav`: Uses accent colors for hover/focus/selected (sidebar-style). |

### List.Item

Renders a `<button>` by default, or an `<a>` when `href` is provided.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `href?` | `string` | — | When provided, renders the item as an anchor element. |
| `selected?` | `boolean` | — | Marks the item as selected for styling. |
| `shortcut?` | `string` | — | Optional shortcut hint rendered on the trailing edge. |
| `destructive?` | `boolean` | — | Applies destructive styling to the item. |

### List.Item.Field

Renders a `<label>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `selected?` | `boolean` | — | Marks the row as selected for styling. |

## Notes

- Use variant="nav" for sidebar-style navigation with softer accent colors.
- Use Item for rows in lists, menus and comboboxes.

---

_Source: `src/components/list/index.tsx`_
