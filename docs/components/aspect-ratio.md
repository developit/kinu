# Aspect Ratio

Maintains responsive boxes at a fixed ratio using pure CSS.

## Usage

```tsx
import {AspectRatio} from 'kinu';

<AspectRatio ratio="16 / 9">
  <img src="..." alt="Video thumbnail" />
</AspectRatio>
```

## API

### AspectRatio

Renders a `<div>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `ratio?` | `string \| number` | — | Aspect ratio expressed as a CSS ratio (`"16 / 9"`) or a number (`16 / 9`). |

## Notes

- Wraps a `<div>` that defines the ratio using a CSS custom property.

---

_Source: `src/components/aspect-ratio/index.tsx`_
