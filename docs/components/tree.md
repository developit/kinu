# Tree

Composable tree view built from native `<details>` and `<summary>` primitives.

## Usage

```tsx
import {Tree} from 'kinu';

<Tree>
  <Tree.Group open>
    <Tree.GroupLabel>src</Tree.GroupLabel>
    <Tree.GroupItems>
      <Tree.Item>index.ts</Tree.Item>
    </Tree.GroupItems>
  </Tree.Group>
</Tree>
```

## API

### `Tree` → `<div k="tree">`

### `Tree.Group` → `<details k="tree-item">`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `open?` | `boolean` | — | Controls the open state of the tree group. |

### `Tree.GroupLabel` → `<summary k="tree-label">`

### `Tree.GroupItems` → `<div k="tree-group">`

### `Tree.Item` → `<button k="tree-leaf">`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `disabled?` | `boolean` | — | Disable tree item interactions. |

## Notes

- State is native via the `open` attribute on `Tree.Group`.
- Nest `Tree.Group` inside `Tree.GroupItems` for deeper hierarchies.

---

_Source: `src/components/tree/index.tsx`_
