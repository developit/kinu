# Tree

Composable tree view built from native `<details>` and `<summary>` primitives.

## Usage

```tsx
import {Tree, TreeGroup, TreeGroupItems, TreeGroupLabel, TreeItem} from 'kinu';

<Tree>
  <TreeGroup open>
    <TreeGroupLabel>src</TreeGroupLabel>
    <TreeGroupItems>
      <TreeItem>index.ts</TreeItem>
    </TreeGroupItems>
  </TreeGroup>
</Tree>
```

## API

### Tree

Renders a `<div>`.

### TreeGroup

Renders a `<details>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `open?` | `boolean` | — | Controls the open state of the tree group. |

### TreeGroupLabel

Renders a `<summary>`.

### TreeGroupItems

Renders a `<div>`.

### TreeItem

Renders a `<button>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `disabled?` | `boolean` | — | Disable tree item interactions. |

## Notes

- State is native via the `open` attribute on `TreeGroup`.
- Nest `TreeGroup` inside `TreeGroupItems` for deeper hierarchies.
- Up and Down move between the rows on show. Right opens a group or goes into it, and Left closes it or goes out to the one around it.

---

_Source: `src/components/tree/index.tsx`_
