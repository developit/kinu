# Item

Generic selectable item for lists, menus, comboboxes, and more.

## Usage

```tsx
import {Item} from 'kinu';

<Item selected>Inbox</Item>
```

## API

### Item

Renders a `<button>` by default, or an `<a>` when `href` is provided.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `href?` | `string` | — | When provided, renders the item as an anchor element. |
| `selected?` | `boolean` | — | Marks the item as selected for styling. |
| `shortcut?` | `string` | — | Optional shortcut hint rendered on the trailing edge. |
| `destructive?` | `boolean` | — | Applies destructive styling to the item. |

### Item.Field

Renders a `<label>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `selected?` | `boolean` | — | Marks the row as selected for styling. |

## Notes

- Items are out of the Tab order: the list or menu around them moves focus with the arrow keys. Use a Button for a lone action.
- The same component works in every list-like context: List, Listbox, DropdownMenu, ContextMenu, Combobox.
- Prefer the named Item import in menus. Item.Field keeps embedded controls from dismissing the menu on click.
- `<Item.Field>` renders as `<label>` so the whole row acts as the click target for a nested form control — drop a `<Checkbox>`, `<Switch>`, `<Radio>`, `<Input>`, `<Slider>`, etc. inside it.

---

_Source: `src/components/item/index.tsx`_
