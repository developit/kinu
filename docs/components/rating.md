# Rating

Star rating built from a native radio group — form-associated, zero JavaScript.

## Usage

```tsx
import {Rating} from 'kinu';

<Rating name="score" defaultValue={3} />
```

## Exports

| Name | Description | Rendered HTML |
| --- | --- | --- |
| Rating | Component | `<input k="rating">` |

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| size | `RatingSize` | 'md' | Star size. |

## Notes

- Zero JavaScript: a styled native `<input type="range">`. The fill follows the live value entirely in CSS — a thumb `box-shadow` paints the filled stars on WebKit and `::-moz-range-progress` on Firefox, masked into a star row; the star count reads from `max` via typed `attr()`.
- Keyboard-accessible and form-submittable natively: set `name` and a `defaultValue`, arrow keys adjust, and the value submits with the form.
- Its API is the native range: `max` sets the number of stars (default 5; read by CSS via Baseline-2025 typed `attr()`, older engines show 5), `defaultValue` / `value` the rating, `readOnly` a non-interactive display. `size` (`sm`/`md`/`lg`) scales the stars.

---

_Source: `src/components/rating/index.tsx`
