# Avatar

Styled `<img>` avatar that falls back to initials from the alt text.

## Usage

```tsx
import {Avatar} from 'kinu';

<Avatar alt="JM" src="/user.jpg" />
```

## API

### `Avatar` → `<img k="avatar">`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `src?` | `string` | — | Image source for the avatar. |
| `alt?` | `string` | — | Alt text used by the image and for fallback initials. |
| `children?` | `string \| number \| ComponentChildren` | — | Fallback initials or text rendered via the alt attribute. |
| `size?` | `'sm' \| 'md' \| 'lg'` | — | Size preset for the avatar. |

### `Avatar.Group` → `<div k="avatar-group">`

## Notes

- Uses the alt attribute content as a CSS-rendered fallback when the image fails.
- Override dimensions in CSS if you need sizes other than the 2rem default.
- Wrap several avatars in `<Avatar.Group>` to get the overlapping stacked layout.

---

_Source: `src/components/avatar/index.tsx`_
