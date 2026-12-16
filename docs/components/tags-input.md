# Tags Input

Composable token field: the app renders the tags, TagsInput makes them look and act like one input.

## Usage

```tsx
import {TagsInput} from 'kinu';

<TagsInput onChange={(e) => setTags(TagsInput.values(e))}>
  {tags.map((t) => <TagsInput.Tag key={t} name="tags" value={t} />)}
  <TagsInput.Field placeholder="Add a tag…" />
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

## Notes

- State-free: you own the tag array and render it; the DOM is the source of truth between renders. `TagsInput.values(e)` reads it on a root `change` — every non-empty value in order, trimmed and deduped — and clears the field. Filter the result for max/validation.
- `TagsInput.Tag` is a `readonly` `<input>` styled as a Chip, so `name`/`value` submit natively — read `formData.getAll(name)`. Backspace/Delete on a focused tag moves focus to its neighbour, empties it and fires a native `change` (that is a removal).
- `TagsInput.Field` is `<input form="">`, detached from any enclosing form: Enter never submits and the draft text is never sent, while the browser still fires `change` on Enter (and on blur) — that is an addition. Backspace in the empty field focuses the last tag.
- Both `change` events bubble, so one root `onChange` handles adding and removing; handle a Tag’s or the Field’s own `onChange` instead for finer control. The keyboard behaviour is a default `onKeyDown`; passing your own replaces it.

---

_Source: `src/components/tags-input/index.tsx`
