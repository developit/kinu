# Card

Surface container with padding, border, and typography defaults.

## Usage

```tsx
import {Card} from 'kinu';

<Card>
  <h3>Title</h3>
  <p>Content</p>
</Card>
```

## API

### `Card` → `<div k="card">`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `padding?` | `'none' \| 'sm' \| 'lg'` | 'md' | Padding preset for the card content. |

## Notes

- Wraps a `<div>` and exposes padding control via attributes.

---

_Source: `src/components/card/index.tsx`_
