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

## Notes

- Uses native `<table>` markup so semantics stay intact.
- For a sticky header, give the scroll container a max-height and overflow: auto, then style the header cells with position: sticky and top: 0. The stylesheet has a [sticky] selector but Table has no typed sticky prop.

---

_Source: `src/components/table/index.tsx`_
