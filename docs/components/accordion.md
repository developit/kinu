# Accordion

Disclosure built on the native `<details>` element with smooth open and close animation.

## Usage

```tsx
import {Accordion} from 'kinu';

<Accordion open>
  <summary>Details</summary>
  <p>Hidden content</p>
</Accordion>
```

## API

### Accordion

Renders a `<details>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `open?` | `boolean` | — | Controls the open state of the details element. |
| `peek?` | `boolean` | — | A single quiet line, for the steps of a job. While `busy` and closed, the latest of them stay in view. Put them in one element, such as a `Timeline`. |
| `busy?` | `boolean` | — | With `peek`, whether the job is still running. |

## Notes

- Forwards every native `<details>` attribute so you can control open state.
- Provide your own `<summary>` element to define the trigger.
- Pass the same `name` to multiple accordions to make them mutually exclusive — only one can be open at a time in a group (HTML 2024 `<details name>`).
- For the steps of an agent or a job, put a `Timeline` of `TimelineEntry state` in `<Accordion peek busy>`. The latest four rows stay in view while it runs and fold away after. In each step, `<b>` is the verb, `<span>` is cut to fit, `<time>` goes at the end, and a `<pre>` or another `<Accordion peek>` goes underneath.
- With `peek`, put the label in a `<span key={label}>` to fade in each new one, and say when the job ends in a `role="status"` of your own.

---

_Source: `src/components/accordion/index.tsx`_
