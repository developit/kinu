# Tags Input

Editable token box: a plaintext contenteditable whose tags are native checkboxes, so editing and form submission are the browser’s.

## Usage

```tsx
import {TagsInput} from 'kinu';

<TagsInput aria-label="Tags" placeholder="Add a tag…">
  {tags.map((t) => <TagsInput.Tag key={t} name="tags" value={t} />)}
</TagsInput>
```

## Exports

| Name | Description | Rendered HTML |
| --- | --- | --- |
| TagsInput | Component | — |

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| invalid | `boolean` | — | Show the invalid (destructive) border. |
| placeholder | `string` | — | Shown while the box has no tags and no typed text. |

## Notes

- The box is `contenteditable="plaintext-only"` and each `TagsInput.Tag` is a checked `<input type="checkbox" name value>` drawn as a Chip. The editor treats tags as atoms, so typing, caret movement over tags, and Backspace/Delete (or deleting a selection) are all native.
- Tags submit with the form natively: read them with `formData.getAll(name)`. A deleted tag is simply gone from the DOM and the form, and the box fires a native, bubbling `input`; sync your state from FormData there.
- Enter fires `change` on the box with the typed text as its `textContent`, then clears it and puts the caret at the end. Undo/redo are blocked so they cannot resurrect tags your state already dropped.
- The library ships one `beforeinput` handler; there is no separate text field. Give the box an `aria-label`; each tag is labelled by its value.

---

_Source: `src/components/tags-input/index.tsx`
