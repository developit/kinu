# Pagination

Page navigation using button controls.

## Usage

```tsx
import {Pagination, PaginationItem, PaginationLink, PaginationList} from 'kinu';

<Pagination>
  <PaginationList>
    <PaginationItem><PaginationLink aria-current="page">1</PaginationLink></PaginationItem>
  </PaginationList>
</Pagination>
```

## API

### Pagination

Renders a `<nav>`.

### PaginationList

Renders an `<ul>`.

### PaginationItem

Renders a `<li>`.

### PaginationLink

Renders a `<button>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `aria-current?` | `'page' \| 'true' \| 'false' \| boolean` | — | Marks the current page for styling. |

## Notes

- Renders `<nav>` and list markup for accessibility.
- Use aria-current on the active page link.

---

_Source: `src/components/pagination/index.tsx`_
