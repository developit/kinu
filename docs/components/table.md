# Table

Native table with bordered cells and shaded headers.

## Usage

```tsx
import {Table} from 'kinu';

<Table>
  <thead><tr><th scope="col">City</th></tr></thead>
  <tbody><tr><td>Hamilton</td></tr></tbody>
</Table>
```

## API

### Table

Renders a `<table>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `sticky?` | `boolean` | — | Keep the header visible while the table's container scrolls. |
| `pinned?` | `boolean` | — | Keep the first column visible while the table's container scrolls sideways. |
| `selectable?` | `boolean` | — | Highlight rows that have a checked `Checkbox` or `Radio`. |

## Notes

- Uses native `<table>` markup so semantics stay intact.
- `sticky` keeps the header in view and `pinned` the first column. Both stick to the nearest scrolling element, so wrap the table in one with `overflow: auto`.
- `selectable` highlights each row that has a checked `Checkbox` or `Radio`.
- Put a plain `<button>` in a `<th>` for sorting, and set `aria-sort` on the `<th>` to show the arrow. Sorting the rows is up to you.

---

_Source: `src/components/table/index.tsx`_
