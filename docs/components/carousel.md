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

### `Carousel`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `id?` | `string` | — | Optional ID for the carousel content. If not provided, one will be auto-generated. |

### `CarouselContent`

### `CarouselItem` → `<div k="carousel-item">`

### `CarouselPrevious` → `<button k="carousel-previous">`

### `CarouselNext` → `<button k="carousel-next">`

## Notes

- Leverages CSS scroll snap for buttery momentum.
- Content remains fully declarative.

---

_Source: `src/components/carousel/index.tsx`_
