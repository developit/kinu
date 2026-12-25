# Alert Dialog

Alias of Dialog for urgent decisions. Provides context without rendering an element. Supply accessible alert semantics on Dialog.Content.

## Usage

```tsx
import {AlertDialog, Button, Dialog} from 'kinu';

<AlertDialog>
  <Dialog.Trigger><Button>Reset</Button></Dialog.Trigger>
  <Dialog.Content role="alertdialog" aria-label="Reset settings?" aria-describedby="warning">
    <p id="warning">Unsaved settings will be lost.</p>
    <Dialog.Close><Button>Cancel</Button></Dialog.Close>
    <Button variant="destructive" onClick={() => location.reload()}>Reset</Button>
  </Dialog.Content>
</AlertDialog>
```

## API

### AlertDialog

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `id?` | `string` | — | Optional ID for the dialog. If not provided, one will be auto-generated. |

### AlertDialog.Trigger

Decorates its child. Pass a single element that accepts the forwarded props.

### AlertDialog.Content

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `id?` | `string` | — | Override the auto-generated dialog ID. |

### AlertDialog.Close

Decorates its child. Pass a single element that accepts the forwarded props.

## Notes

- Use Dialog.Trigger, Dialog.Content and Dialog.Close inside AlertDialog. The AlertDialog type only exposes the root.
- Unlike Dialog, an alert does not close on an outside click. Escape still closes it. Set `closedby="any"` on its content to allow it.

---

_Source: `src/components/alert-dialog/index.tsx`_
