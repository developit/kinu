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

### CarouselItem

Renders a `<div>`.

### CarouselPrevious

Renders a `<button>`.

### CarouselNext

Renders a `<button>`.

## Notes

- Leverages CSS scroll snap for buttery momentum.
- Content remains fully declarative.

---

_Source: `src/components/carousel/index.tsx`_
