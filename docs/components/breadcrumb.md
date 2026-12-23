# Breadcrumb

Composable breadcrumb trail built from list primitives.

## Usage

```tsx
import {Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList} from 'kinu';

<Breadcrumb>
  <BreadcrumbList>
    <BreadcrumbItem><BreadcrumbLink href="/">Home</BreadcrumbLink></BreadcrumbItem>
  </BreadcrumbList>
</Breadcrumb>
```

## API

### `Breadcrumb` → `<nav k="breadcrumb">`

### `BreadcrumbList` → `<ol k="breadcrumb-list">`

### `BreadcrumbItem` → `<li k="breadcrumb-item">`

### `BreadcrumbLink` → `<a k="breadcrumb-link">`

## Notes

- Ships structural wrappers so you can supply router-aware links.
- Uses semantic list markup for accessibility.

---

_Source: `src/components/breadcrumb/index.tsx`_
