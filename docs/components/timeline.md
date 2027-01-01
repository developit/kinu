# Timeline

Vertical sequence of events with connecting line + dot markers.

## Usage

```tsx
import {Timeline, TimelineEntry} from 'kinu';

<Timeline>
  <TimelineEntry>
    Jason pushed 3 commits
    <time>2h ago</time>
  </TimelineEntry>
</Timeline>
```

## API

### Timeline

Renders an `<ol>`.

### TimelineEntry

Renders a `<li>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `state?` | `'next' \| 'busy' \| 'done' \| 'failed' \| 'stopped'` | — | Shows how far along a step is, as an icon in place of the dot. |

## Notes

- Renders as `<ol>` + `<li>` so activity feeds and audit logs stay semantic.
- Dot and connector line are both drawn on each entry from one `--k-timeline-x` variable (the dot radius), so they can't drift out of alignment.
- Drop a native `<time>` element inside an entry for the trailing timestamp — add `dateTime="..."` for machine-readable semantics.
- Set `state` on an entry to draw an icon in place of its dot. Screen readers say it too, as "Failed" for example. Set `--k-timeline-label` to change or translate that.

---

_Source: `src/components/timeline/index.tsx`_
