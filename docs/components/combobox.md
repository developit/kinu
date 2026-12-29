# Combobox

Text suggestions filtered as you type. Read Combobox.Input onInput.

## Usage

```tsx
import {Combobox, Item} from 'kinu';

<Combobox>
  <Combobox.Input aria-label="City" name="city" placeholder="Find a city" />
  <Combobox.List>
    <Item>Hamilton</Item>
    <Item>Toronto</Item>
  </Combobox.List>
</Combobox>
```

## API

### Combobox

Renders a `<span>`.

### Combobox.Input, ComboboxInput

Renders an `<input>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value?` | `native input.value` | — | Input value for controlled usage. |
| `placeholder?` | `string` | — | Placeholder text for the input. |
| `onInput?` | `native input.onInput` | — | Change handler for controlled inputs. |
| `disabled?` | `boolean` | — | Disable the input. |

### Combobox.List, ComboboxList

Renders a `<dialog>`.

### Combobox.Item, Combobox.Option (deprecated), ComboboxOption (deprecated)

Renders a `<button>` by default, or an `<a>` when `href` is provided.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `href?` | `string` | — | When provided, renders the item as an anchor element. |
| `selected?` | `boolean` | — | Marks the item as selected for styling. |
| `shortcut?` | `string` | — | Optional shortcut hint rendered on the trailing edge. |
| `destructive?` | `boolean` | — | Applies destructive styling to the item. |

### Combobox.Item.Field

Renders a `<label>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `selected?` | `boolean` | — | Marks the row as selected for styling. |

## Notes

- Focus opens the list. Typing filters items. Selecting an item copies its value or text into the input and dispatches a bubbling input event.
- Read e.currentTarget.value in onInput on Combobox.Input. Use Select when arbitrary text is invalid.
- Announces its options to screen readers as a combobox with a listbox. Label both with aria-label.

---

_Source: `src/components/combobox/index.tsx`_
