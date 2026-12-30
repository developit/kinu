# Pagination

Styles a plain list of links or buttons as page navigation.

## Usage

```tsx
import {Pagination} from 'kinu';

<Pagination aria-label="Pages">
  <ul>
    <li><a href="?page=1" aria-current="page">1</a></li>
    <li><a href="?page=2">2</a></li>
  </ul>
</Pagination>
```

## API

### Pagination

Renders a `<nav>`.

## Notes

- Use links, or `<button type="button">` when the page changes without a new URL.
- Set `aria-current="page"` on the active one.

---

_Source: `src/components/pagination/index.tsx`_
