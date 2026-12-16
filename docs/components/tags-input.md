# Tags Input

Composable token field: the app renders the tags, TagsInput makes them look and act like one input.

## Usage

```tsx
import {TagsInput} from 'kinu';

<TagsInput>
  {tags.map((t) => <TagsInput.Tag key={t} name="tags" value={t} onChange={() => remove(t)} />)}
  <TagsInput.Field onChange={(e) => { add(e.currentTarget.value); e.currentTarget.value = ''; }} />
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

- State-free: you own the tag array. Dedupe, max and validation are app code, so the library ships no state machine.
- `TagsInput.Tag` is a `readonly` `<input>` styled as a chip, so `name`/`value` submit natively — give every tag the same `name` and read `formData.getAll(name)`. Backspace/Delete on a focused tag moves focus to its neighbour, empties it and fires a native `change`: a Tag’s `onChange` means "remove me".
- `TagsInput.Field` is `<input form="">`, detached from any enclosing form: Enter never submits and the draft text is never sent, while the browser still fires `change` on Enter (and on blur) — treat it as "add a tag". Backspace in the empty field focuses the last tag.
- The keyboard behaviour is a default `onKeyDown`; passing your own `onKeyDown` replaces it. The field stretches over the box’s empty space, so clicking after the last tag focuses it.

---

_Source: `src/components/tags-input/index.tsx`
