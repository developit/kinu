# Swipe Item

A row you swipe sideways to act on, by touch.

## Usage

```tsx
import {Item, SwipeAction, SwipeItem} from 'kinu';

<SwipeItem>
  <Item href="/mail/1">Weekly report</Item>
  <SwipeAction onClick={() => alert('Archived')}>Archive</SwipeAction>
</SwipeItem>
```

## API

### SwipeItem

Renders a `<div>`.

### SwipeAction

Renders a `<button>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `onClick?` | `native button.onClick` | — | Called when the row is swiped to this action, or it's pressed. |

## Notes

- Put the row in one element, with a SwipeAction after it, before it, or both. Let go with more than half of one in view and that button is clicked. The row slides back either way.
- Actions are ordinary buttons, so Tab and screen readers reach them. If the row already has the same buttons, give the actions `tabIndex={-1}` and `aria-hidden`.
- A mouse can't swipe, so offer the same action in the row or in a menu. A swipe is easy to make by accident, so let people undo it.
- Each action is 12rem wide, or 60% of the row if that is less. Style it with `class`.

---

_Source: `src/components/swipe-item/index.tsx`_
