# Chip

Badge-like label with an optional inline action button.

## Usage

```tsx
import {Chip} from 'kinu';

<Chip>Preact<Chip.Button aria-label="Copy tag" onClick={() => navigator.clipboard.writeText("Preact")}>⧉</Chip.Button></Chip>
```

## API

### `Chip` → `<button k="chip">`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant?` | `'primary' \| 'destructive' \| 'outline'` | — | Visual variant for the chip. |
| `selected?` | `boolean` | — | Marks the chip as selected for styling. |

### `Chip.Button` → `<span k="chip-button">`

## Notes

- Chip.Button fires standard click events with no custom event wiring.
- Use the selected attribute to mark a chip as active.
- Chip.Button automatically spans the full height and hugs the rounded edge.

---

_Source: `src/components/chip/index.tsx`_
