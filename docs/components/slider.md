# Slider

Range input with CSS-driven track and thumb styling.

## Usage

```tsx
import {Slider} from 'kinu';

<Slider aria-label="Volume" min={0} max={100} value={50} />
```

## API

### `Slider` → `<input k="slider">`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `min?` | `number` | — | Minimum slider value. |
| `max?` | `number` | — | Maximum slider value. |
| `value?` | `number` | — | Current slider value. |
| `step?` | `number` | — | Step granularity for the slider. |
| `onInput?` | `native input.onInput` | — | Change handler for the slider input. |
| `disabled?` | `boolean` | — | Disable the slider. |

## Notes

- Wraps `<input type="range">` for seamless form integration.
- Read the number via event.currentTarget.valueAsNumber.

---

_Source: `src/components/slider/index.tsx`_
