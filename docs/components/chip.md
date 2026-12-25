# Chip

Badge-like label with an optional inline action button.

## Usage

```tsx
import {Chip} from 'kinu';

<Chip>Tag<Chip.Button aria-label="Remove Tag" onClick={remove}>×</Chip.Button></Chip>
```

## Exports

| Name | Description | Rendered HTML |
| --- | --- | --- |
| Chip | Component | — |
| Chip.Button | Component | `<button k="chip-button">` |

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| variant | `ChipVariant` | — | Visual variant for the chip. |
| selected | `boolean` | — | Marks the chip as selected for styling. |

## Notes

- Renders a `<button>` when given `onClick` (or as a trigger's child), otherwise a `<span>`. Buttons can't nest, so give a chip either `onClick` or a `Chip.Button`, not both.
- Chip.Button is a real `<button>`; give it an `aria-label` that names what it acts on.
- Use the selected attribute to mark a chip as active.
- Chip.Button automatically spans the full height and hugs the rounded edge.

---

_Source: `src/components/chip/index.tsx`
