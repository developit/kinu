# Breadcrumb

Styles a plain list of links as a breadcrumb trail.

## Usage

```tsx
import {Breadcrumb} from 'kinu';

<Breadcrumb aria-label="Breadcrumb">
  <ol>
    <li><a href="/">Home</a></li>
    <li aria-current="page">Settings</li>
  </ol>
</Breadcrumb>
```

## API

### Breadcrumb

Renders a `<nav>`.

## Notes

- Put an `<ol>` inside. Links can be plain or from your router.

---

_Source: `src/components/breadcrumb/index.tsx`_
