# Hover Card

Hover preview card with trigger/content primitives.

## Usage

```tsx
import {HoverCard, HoverCardContent, HoverCardTrigger} from 'kinu';

<HoverCard>
  <HoverCardTrigger>Hover me</HoverCardTrigger>
  <HoverCardContent>Details</HoverCardContent>
</HoverCard>
```

## API

### HoverCard

Renders a `<div>`.

### HoverCardTrigger

Renders a `<span>`.

### HoverCardContent

Renders a `<div>`.

## Notes

- CSS hover reveals the content. Keep essential actions accessible outside the card.
- Place HoverCardContent directly under HoverCard for the hover selector to match.

---

_Source: `src/components/hover-card/index.tsx`_
