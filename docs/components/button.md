# Button

Use for actions or pass `href` for navigation.

## Usage

```tsx
import {Button} from 'kinu';

<Button variant="outline">Action</Button>
```

## API

### Button

Renders a `<button>` by default, or an `<a>` when `href` is provided.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant?` | `'destructive' \| 'outline' \| 'secondary' \| 'ghost' \| 'link' \| 'input' \| null` | 'default' | Visual style variant. |
| `size?` | `'sm' \| 'lg' \| 'icon' \| null` | — | Size preset for the button. Omit it for the default size. |
| `loading?` | `boolean \| null` | — | Shows pending styling and blocks pointer clicks. Add disabled to prevent keyboard activation. |
| `href?` | `string \| null` | — | When provided, renders the Button as an anchor element. |
| `target?` | `native a.target \| null` | — | Target for anchor elements. |
| `rel?` | `native a.rel \| null` | — | Relationship between the current page and the linked resource. |
| `onClick?` | `native button.onClick \| null` | — | Click handler for the button. |
| `disabled?` | `boolean \| null` | — | Disables interactions and applies disabled styling. |
| `type?` | `native button.type \| null` | — | Button type attribute. |

## Notes

- Buttons default to type="button". Set type="submit" for form submission. Pair loading with disabled to prevent keyboard activation too.
- Supports size attributes (sm, lg, icon) controlled purely with CSS.

---

_Source: `src/components/button/index.tsx`_
