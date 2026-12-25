# Chip

Badge-like label with an optional inline action button.

## Usage

```tsx
import {Chip} from 'kinu';

<Chip>Preact<Chip.Button aria-label="Copy tag" onClick={() => navigator.clipboard.writeText("Preact")}>⧉</Chip.Button></Chip>
```

## API

### Chip

Renders a `<span>` by default, or a `<button>` when `onClick` or `commandfor` or `commandFor` is provided.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant?` | `'primary' \| 'destructive' \| 'outline'` | — | Visual variant for the chip. |
| `selected?` | `boolean` | — | Marks the chip as selected for styling. |

### Chip.Button

Renders a `<button>`.

## Notes

- Buttons can't nest, so give a chip either `onClick` or a `Chip.Button`, not both.
- Chip.Button is a real `<button>`; give it an `aria-label` that names what it acts on.
- Use the selected attribute to mark a chip as active.
- Chip.Button automatically spans the full height and hugs the rounded edge.

---

_Source: `src/components/chip/index.tsx`_
