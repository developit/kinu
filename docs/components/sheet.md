# Sheet

Right-side overlay panel.

## Usage

```tsx
import {Button, Sheet, SheetClose, SheetContent, SheetTrigger} from 'kinu';

<Sheet>
  <SheetTrigger><Button>Details</Button></SheetTrigger>
  <SheetContent aria-label="Details">
    <p>More information</p>
    <SheetClose><Button>Close</Button></SheetClose>
  </SheetContent>
</Sheet>
```

## API

### `Sheet` → `<div k="sheet">`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `id?` | `string` | — | Optional ID for the sheet dialog. If not provided, one will be auto-generated. |

### `Sheet.Trigger`, `SheetTrigger` → `decorates child`

### `Sheet.Content`, `SheetContent` → `<dialog k="sheet-content">`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `id?` | `string` | — | Override the auto-generated dialog ID. |

### `Sheet.Close`, `SheetClose` → `decorates child`

## Notes

- Sheet opens from the right. Use Drawer for a bottom panel.
- SheetClose attaches the close command to any child element.
- On touch devices the sheet is swipeable — swipe it back toward the edge it came from to dismiss. The gesture is native CSS scroll-snapping, so momentum and snap-back come from the browser.
- SheetContent wraps your children in a `[k="sheet-panel"]` element: the dialog is the swipe scroller and the panel is the surface, which keeps content in normal block flow at every breakpoint. Style through the panel if you target direct children (`[k="sheet-content"] > …`); descendant selectors are unaffected.

---

_Source: `src/components/sheet/index.tsx`_
