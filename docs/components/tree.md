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

### Tree

Renders a `<div>`.

### Tree.Group

Renders a `<details>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `open?` | `boolean` | — | Controls the open state of the tree group. |

### Tree.GroupLabel

Renders a `<summary>`.

### Tree.GroupItems

Renders a `<div>`.

### Tree.Item

Renders a `<button>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `disabled?` | `boolean` | — | Disable tree item interactions. |

## Notes

- State is native via the `open` attribute on `Tree.Group`.
- Nest `Tree.Group` inside `Tree.GroupItems` for deeper hierarchies.

---

_Source: `src/components/tree/index.tsx`_
