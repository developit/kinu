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

### Sheet

Renders a `<div>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `id?` | `string` | — | Optional ID for the sheet dialog. If not provided, one will be auto-generated. |

### Sheet.Trigger, SheetTrigger

Decorates its child. Pass a single element that accepts the forwarded props.

### Sheet.Content, SheetContent

Renders a `<dialog>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `id?` | `string` | — | Override the auto-generated dialog ID. |

### Sheet.Close, SheetClose

Decorates its child. Pass a single element that accepts the forwarded props.

## Notes

- Sheet opens from the right. Use Drawer for a bottom panel.
- SheetClose attaches the close command to any child element.
- On touch devices the sheet is swipeable — swipe it back toward the edge it came from to dismiss. The gesture is native CSS scroll-snapping, so momentum and snap-back come from the browser.
- SheetContent wraps its children in a panel inside the scrollable dialog. Use descendant selectors when styling the contents.

---

_Source: `src/components/sheet/index.tsx`_
