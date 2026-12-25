# Scroll Area

Overflow wrapper with custom scrollbars and shadow indicators.

## Usage

```tsx
import {ScrollArea} from 'kinu';

<ScrollArea style={{height: '200px'}}><div>Long content</div></ScrollArea>
```

## Exports

| Name | Description | Rendered HTML |
| --- | --- | --- |
| ScrollArea | Scrollable area | `<div k="scroll-area">` |

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| stick | `boolean` | — | Start at the bottom and stay there as content grows, until the user scrolls
up. For chats and logs. Wrap the content in a single element. |

## Notes

- Applies scroll shadows using CSS masks.
- Forwards native overflow attributes for flexibility.
- `stick` starts at the bottom and stays there as content grows, until the user scrolls up. It is CSS only. Wrap the content in a single element, since the scroll box is a reversed flex column.

---

_Source: `src/components/scroll-area/index.tsx`
