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

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `stick?` | `boolean` | — | Start at the bottom and stay there as content grows, until the user scrolls up. For chats and logs. Wrap the content in a single element. |

## Notes

- Set a height or max-height to constrain the scroll area.
- If nothing inside can take focus, add `tabIndex={0}`, `role="region"` and an `aria-label` so it scrolls from the keyboard in Safari, which other browsers do by themselves.
- Use CSS to customize overflow.
- `stick` starts at the bottom and stays there as content grows, until the user scrolls up. It is CSS only. Wrap the content in a single element, since the scroll box is a reversed flex column.

---

_Source: `src/components/scroll-area/index.tsx`_
