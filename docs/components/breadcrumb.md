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

### Breadcrumb

Renders a `<nav>`.

### BreadcrumbList

Renders an `<ol>`.

### BreadcrumbItem

Renders a `<li>`.

### BreadcrumbLink

Renders an `<a>`.

## Notes

- Ships structural wrappers so you can supply router-aware links.
- Uses semantic list markup for accessibility.

---

_Source: `src/components/breadcrumb/index.tsx`_
