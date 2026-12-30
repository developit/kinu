# Listbox

Non-modal filterable list for inline search and selection.

## Usage

```tsx
import {Item, Listbox, ListboxInput, ListboxList} from 'kinu';

<Listbox>
  <ListboxInput aria-label="Filter fruit" />
  <ListboxList><Item>Apple</Item><Item>Pear</Item></ListboxList>
</Listbox>
```

## API

### Listbox

Renders a `<div>`.

### ListboxInput

Renders an `<input>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value?` | `native input.value` | — | Input value for controlled usage. |
| `placeholder?` | `string` | — | Placeholder text for the input. |
| `onInput?` | `native input.onInput` | — | Change handler for controlled inputs. |
| `disabled?` | `boolean` | — | Disable the input. |

### ListboxList

Renders a `<div>`.

## Notes

- Selection is developer-controlled via the selected attribute on options.
- Shares filtering logic with Combobox via the filterItems utility.
- Unlike Combobox, the list is always visible with no dialog or popover.
- Put it directly inside `DialogContent` for a command palette: the input gets focus, Enter runs the first match, and the arrow keys move through the rest.

---

_Source: `src/components/listbox/index.tsx`_
