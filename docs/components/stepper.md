# Stepper

Horizontal ordered steps with numbered markers and connectors.

## Usage

```tsx
import {Stepper} from 'kinu';

<Stepper>
  <li>Cart</li>
  <li aria-current="step">Payment</li>
  <li>Review</li>
</Stepper>
```

## Exports

| Name | Description | Rendered HTML |
| --- | --- | --- |
| Stepper | Component | `<ol k="stepper">` |

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| complete | `boolean` | — | Every step is done, so none is current. |

## Notes

- Pure CSS: an `<ol>` whose `<li>` children are the steps, numbered with CSS counters and joined by connectors.
- Mark the current step with `aria-current="step"`. The steps before it show as complete. When they are all done, drop it and pass `complete`.
- Distinct from `Timeline` (vertical event feed) and `Progress` (continuous bar).

---

_Source: `src/components/stepper/index.tsx`
