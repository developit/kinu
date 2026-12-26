# Combobox

Text suggestions filtered as you type. Read ComboboxInput onInput.

## Usage

```tsx
import {Combobox, ComboboxInput, ComboboxList, Item} from 'kinu';

<Combobox>
  <ComboboxInput aria-label="City" name="city" placeholder="Find a city" />
  <ComboboxList>
    <Item>Hamilton</Item>
    <Item>Toronto</Item>
  </ComboboxList>
</Combobox>
```

## API

### Combobox

Renders a `<span>`.

### ComboboxInput

Renders an `<input>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value?` | `native input.value` | — | Input value for controlled usage. |
| `placeholder?` | `string` | — | Placeholder text for the input. |
| `onInput?` | `native input.onInput` | — | Change handler for controlled inputs. |
| `disabled?` | `boolean` | — | Disable the input. |

### ComboboxList

Renders a `<dialog>`.

## Notes

- Focus opens the list. Typing filters items. Selecting an item copies its value or text into the input and dispatches a bubbling input event.
- Read e.currentTarget.value in onInput on ComboboxInput. Use Select when arbitrary text is invalid.
- Announces its options to screen readers as a combobox with a listbox. Label both with aria-label.

---

_Source: `src/components/combobox/index.tsx`_
