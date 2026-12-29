# Textarea

Native multiline text input.

## Usage

```tsx
import {Textarea} from 'kinu';

<Textarea aria-label="Notes" rows={4} placeholder="Write here" />
```

## API

### Textarea

Renders a `<textarea>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `rows?` | `number` | — | Number of visible text rows. |
| `autosize?` | `boolean` | — | Grow with the content, where `field-sizing` is supported. |
| `placeholder?` | `string` | — | Placeholder text for the textarea. |
| `value?` | `native textarea.value` | — | Textarea value. |
| `onInput?` | `native textarea.onInput` | — | Change handler for controlled textareas. |
| `disabled?` | `boolean` | — | Disables interactions and applies disabled styling. |

## Notes

- Use rows for initial height and CSS resize for user resizing. The stylesheet supports [autosize] but the public TypeScript props omit it.

---

_Source: `src/components/textarea/index.tsx`_
