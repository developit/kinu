# Tags Input

Tags and a text input that look and act like one field. Bring your own input; tags submit natively.

## Usage

```tsx
import {TagsInput} from 'kinu';

<TagsInput aria-label="Tags">
  {tags.map((t) => (
    <TagsInput.Tag key={t} name="tags" value={t} onChange={() => remove(t)} />
  ))}
  <Input
    form=""
    aria-label="Add a tag"
    onChange={(e) => {
      add(e.currentTarget.value);
      e.currentTarget.value = '';
    }}
  />
</TagsInput>
```

## Exports

| Name | Description | Rendered HTML |
| --- | --- | --- |
| TagsInput | Component | `<fieldset k="tags-input">` |
| TagsInput.Tag | Component | `<input k="chip">` |

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| invalid | `boolean` | — | Show the invalid (destructive) border. Also shown while the text control
inside is `:user-invalid`. |

## Notes

- State-free: you own the tag array. The root is a `<fieldset>`, so `disabled` natively disables the tags and the input together.
- `TagsInput.Tag` is a checked `<input type="checkbox" name value>` drawn as a Chip. Give every tag the same `name` and read `formData.getAll(name)`. Removing a tag unchecks it and fires a native `change`, so a Tag’s `onChange` means "remove me".
- Click or tap a tag to remove it, or focus it and press Backspace, Delete or Space. ←/→ move between tags, and Backspace or ← in the empty input focuses the last one. The keys are a default `onKeyDown`; passing your own replaces it.
- The text control is yours: `pattern`, `type`, `list` and so on work as usual, and `:user-invalid` turns the border red. Its native `change` (Enter or blur) is "add a tag".
- Set `form=""` on the input. It detaches the input from the surrounding form, so Enter adds a tag instead of submitting. It also leaves the input out of that form’s validation, so check "at least one tag" in app code.

---

_Source: `src/components/tags-input/index.tsx`
