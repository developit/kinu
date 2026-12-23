# Listbox

Non-modal filterable list for inline search and selection.

## Usage

```tsx
import {Item, Listbox} from 'kinu';

<Listbox>
  <Listbox.Input aria-label="Filter fruit" />
  <Listbox.List><Item>Apple</Item><Item>Pear</Item></Listbox.List>
</Listbox>
```

## API

### `Listbox` → `<div k="listbox">`

### `Listbox.Input`, `ListboxInput` → `<input k="listbox-input">`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value?` | `native input.value` | — | Input value for controlled usage. |
| `placeholder?` | `string` | — | Placeholder text for the input. |
| `onInput?` | `native input.onInput` | — | Change handler for controlled inputs. |
| `disabled?` | `boolean` | — | Disable the input. |

### `Listbox.List`, `ListboxList` → `<div k="listbox-list">`

### `Listbox.Item`, `Listbox.Option` (deprecated), `ListboxOption` (deprecated) → `<button k="item"> or <a k="item">`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `href?` | `string` | — | When provided, renders the item as an anchor element. |
| `selected?` | `boolean` | — | Marks the item as selected for styling. |
| `shortcut?` | `string` | — | Optional shortcut hint rendered on the trailing edge. |
| `destructive?` | `boolean` | — | Applies destructive styling to the item. |

### `Listbox.Item.Field` → `<label k="item">`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `selected?` | `boolean` | — | Marks the row as selected for styling. |

## Notes

- Selection is developer-controlled via the selected attribute on options.
- Shares filtering logic with Combobox via the filterItems utility.
- Unlike Combobox, the list is always visible with no dialog or popover.
- Compose with Dialog to build a command palette.

---

_Source: `src/components/listbox/index.tsx`_
