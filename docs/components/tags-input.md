# Tags Input

Tags and a text input that look and act like one field. Bring your own input; tags submit natively.

## Usage

```tsx
import {Input, TagsInput, TagsInputTag} from 'kinu';

<TagsInput aria-label="Tags">
  <TagsInputTag name="tags" value="design" onChange={() => alert('Remove design')} />
  <Input form="" aria-label="Add a tag" onChange={(e) => alert('Add ' + e.currentTarget.value)} />
</TagsInput>
```

## API

### TagsInput

Renders a `<fieldset>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `invalid?` | `boolean` | — | Show the invalid (destructive) border. Also shown while the text control inside is `:user-invalid`. |

### TagsInputTag

Renders an `<input>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name?` | `string` | — | Form field name; give every tag the same one and read them with `formData.getAll(name)`. |
| `value` | `string` | — | The tag's text, also its submitted value. |

## Notes

- State-free: you own the tag array. The root is a `<fieldset>`, so `disabled` natively disables the tags and the input together.
- `TagsInputTag` is a checked `<input type="checkbox" name value>` drawn as a Chip. Give every tag the same `name` and read `formData.getAll(name)`. Removing a tag unchecks it and fires a native `change`, so a Tag’s `onChange` means "remove me".
- Click or tap a tag to remove it, or focus it and press Backspace, Delete or Space. ←/→ move between tags, and Backspace or ← in the empty input focuses the last one. The keys are a default `onKeyDown`; passing your own replaces it.
- The text control is yours: `pattern`, `type` and so on work as usual, and `:user-invalid` turns the border red. Its native `change` (Enter or blur) is "add a tag".
- Set `form=""` on the input. It detaches the input from the surrounding form, so Enter adds a tag instead of submitting. It also leaves the input out of that form’s validation, so check "at least one tag" in app code.

---

_Source: `src/components/tags-input/index.tsx`_
