# List

Interactive selectable list with shared item styling.

## Usage

```tsx
import {Item, List} from 'kinu';

<List>
  <Item selected>Inbox</Item>
  <Item>Drafts</Item>
</List>
```

## API

### List

Renders a `<div>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant?` | `'nav'` | — | Visual variant for the list. - `nav`: Uses accent colors for hover/focus/selected (sidebar-style). |

## Notes

- The list is one Tab stop, and arrow keys move between items.
- Use variant="nav" for sidebar-style navigation with softer accent colors.
- Use Item for rows in lists, menus and comboboxes.

---

_Source: `src/components/list/index.tsx`_
