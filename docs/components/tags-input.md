# Tags Input

Composable token field: the app renders the tags, TagsInput makes them look and act like one input.

## Usage

```tsx
import {TagsInput} from 'kinu';

<TagsInput>
  {tags.map((t) => <Chip key={t}>{t}<Chip.Button onClick={() => remove(t)}>×</Chip.Button></Chip>)}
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

- Composable and state-free: you own the tag array and render each tag (usually a `Chip` with a `Chip.Button` to remove it). Dedupe, max, validation and Backspace-to-remove are a line of app code each, so the library ships no state machine.
- `TagsInput.Field` renders `<input form="">`, which detaches it from any enclosing form: Enter never submits the form and the draft text is never submitted, while the browser still fires a native `change` on Enter (and on blur). Treat `onChange` as "commit a tag".
- To submit tags with a form, render `<input type="hidden" name="tags" value={t}>` per tag and read them with `formData.getAll("tags")`. The field stretches over the box’s empty space, so clicking anywhere after the last tag focuses it.

---

_Source: `src/components/tags-input/index.tsx`
