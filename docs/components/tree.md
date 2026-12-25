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

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `virtual?` | `boolean` | — | Render nodes on demand via CSS content-visibility — keeps very large trees fast without a virtualization library, while nodes stay in the DOM for find-in-page and assistive tech. |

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
- Add `virtual` to render nodes on demand via CSS `content-visibility` — same trade as List, and nodes remain findable in the DOM.

---

_Source: `src/components/tree/index.tsx`_
