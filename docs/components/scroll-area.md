# Scroll Area

Vertically scrolling container.

## Usage

```tsx
import {ScrollArea} from 'kinu';

<ScrollArea style={{height: '200px'}}><div>Long content</div></ScrollArea>
```

## API

### ScrollArea

Renders a `<div>`.

## Notes

- Set a height or max-height to constrain the scroll area.
- If nothing inside can take focus, add `tabIndex={0}`, `role="region"` and an `aria-label` so it scrolls from the keyboard in Safari, which other browsers do by themselves.
- Use CSS to customize overflow.

---

_Source: `src/components/scroll-area/index.tsx`_
