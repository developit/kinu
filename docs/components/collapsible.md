# Collapsible

Minimal hide/show container built on `<details>` without default markers.

## Usage

```tsx
import {Collapsible} from 'kinu';

<Collapsible open>Extra details</Collapsible>
```

## API

### `Collapsible` → `<details k="collapsible">`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `open?` | `boolean` | — | Controls the open state of the details element. |

## Notes

- Renders a details element with an empty summary inserted on mount. Supply open from your app. Use Accordion for a visible summary.

---

_Source: `src/components/collapsible/index.tsx`_
