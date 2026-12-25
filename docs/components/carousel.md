# Carousel

Scroll snapping carousel with previous/next helpers.

## Usage

```tsx
import {Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious} from 'kinu';

<Carousel>
  <CarouselContent>
    <CarouselItem>Slide</CarouselItem>
  </CarouselContent>
  <CarouselPrevious>Previous</CarouselPrevious>
  <CarouselNext>Next</CarouselNext>
</Carousel>
```

## API

### Carousel

Renders a `<div>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `id?` | `string` | — | Optional ID for the carousel content. If not provided, one will be auto-generated. |

### CarouselContent

Renders a `<div>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `dots?` | `boolean` | — | Render native CSS pagination dots beneath the carousel. Progressive enhancement — the prev/next buttons remain the baseline control, and dots only appear where `::scroll-marker` is supported. |

### CarouselItem

Renders a `<div>`.

### CarouselPrevious

Renders a `<button>`.

### CarouselNext

Renders a `<button>`.

## Notes

- Leverages CSS scroll snap for buttery momentum.
- Content remains fully declarative.
- Label the parts: `role="region"` and `aria-label` on CarouselContent, `aria-label` on the previous and next buttons.
- Add `dots` to CarouselContent for native `::scroll-marker` pagination — CSS-only, and it degrades to no dots where the pseudo-element is unsupported.

---

_Source: `src/components/carousel/index.tsx`_
