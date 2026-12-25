# Rating

Star rating built on a native range input.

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
| disabled | `boolean` | — | Display only. (HTML has no read-only range: `readOnly` does nothing.) |

## Notes

- Zero JavaScript: a styled native `<input type="range">`. The fill follows the live value entirely in CSS: the thumb’s `box-shadow` paints the filled stars, masked into a star row.
- Keyboard-accessible and form-submittable natively: set `name` and a `defaultValue`, arrow keys adjust, and the value submits with the form. Label it like any input, with `Label` or `aria-label`.
- Its API is the native range: `max` sets the number of stars (default 5; read by CSS via Baseline-2025 typed `attr()`, older engines show 5), `defaultValue` / `value` the rating, `disabled` a non-interactive display (HTML has no read-only range). Use `step="any"` to show a fractional average. `size` (`sm`/`md`/`lg`) scales the stars.

---

_Source: `src/components/rating/index.tsx`
