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

### `Combobox` → `<span k="combobox">`

### `Combobox.Input`, `ComboboxInput` → `<input k="combobox-input">`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value?` | `native input.value` | — | Input value for controlled usage. |
| `placeholder?` | `string` | — | Placeholder text for the input. |
| `onInput?` | `native input.onInput` | — | Change handler for controlled inputs. |
| `disabled?` | `boolean` | — | Disable the input. |

### `Combobox.List`, `ComboboxList` → `<dialog k="combobox-list">`

### `Combobox.Item`, `Combobox.Option` (deprecated), `ComboboxOption` (deprecated) → `<button k="item"> or <a k="item">`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `href?` | `string` | — | When provided, renders the item as an anchor element. |
| `selected?` | `boolean` | — | Marks the item as selected for styling. |
| `shortcut?` | `string` | — | Optional shortcut hint rendered on the trailing edge. |
| `destructive?` | `boolean` | — | Applies destructive styling to the item. |

### `Combobox.Item.Field` → `<label k="item">`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `selected?` | `boolean` | — | Marks the row as selected for styling. |

## Notes

- Focus opens the list. Typing filters items. Selecting an item copies its value or text into the input and dispatches a bubbling input event.
- Read e.currentTarget.value in onInput on Combobox.Input. Use Select when arbitrary text is invalid.

---

_Source: `src/components/combobox/index.tsx`_
