# Resizable

Resizable container that exposes native CSS handles.

## Usage

```tsx
import {Resizable} from 'kinu';

<Resizable style={{width: "20rem", height: "12rem"}} />
```

## API

### Resizable

Renders a `<div>`.

## Notes

- Wraps a `<div>` with resize: both so the browser handles drag gestures.
- Perfect for scratchpads, preview panes, or demos where users adjust size.

---

_Source: `src/components/resizable/index.tsx`_
