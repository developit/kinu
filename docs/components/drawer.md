# Drawer

Bottom sheet style overlay with trigger and close helpers.

## Usage

```tsx
import {Button, Drawer, DrawerClose, DrawerContent, DrawerTrigger} from 'kinu';

<Drawer>
  <DrawerTrigger><Button>Details</Button></DrawerTrigger>
  <DrawerContent aria-label="Details">
    <p>More information</p>
    <DrawerClose><Button>Close</Button></DrawerClose>
  </DrawerContent>
</Drawer>
```

## API

### Drawer

Renders a `<div>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `id?` | `string` | — | Optional ID for the drawer dialog. If not provided, one will be auto-generated. |

### Drawer.Trigger, DrawerTrigger

Decorates its child. Pass a single element that accepts the forwarded props.

### Drawer.Content, DrawerContent

Renders a `<dialog>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `id?` | `string` | — | Override the auto-generated dialog ID. |

### Drawer.Close, DrawerClose

Decorates its child. Pass a single element that accepts the forwarded props.

## Notes

- Positions content with CSS variables so you can change direction.
- Attach Drawer.Close to any element that should dismiss.
- On touch devices the drawer is swipeable — swipe down to dismiss. The gesture uses native CSS scroll-snapping with no wrapper elements.

---

_Source: `src/components/drawer/index.tsx`_
