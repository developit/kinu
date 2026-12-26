# Alert Dialog

Alias of Dialog for urgent decisions. Provides context without rendering an element. Supply accessible alert semantics on AlertDialogContent.

## Usage

```tsx
import {AlertDialog, AlertDialogContent, Button, DialogClose, DialogTrigger} from 'kinu';

<AlertDialog>
  <DialogTrigger><Button>Reset</Button></DialogTrigger>
  <AlertDialogContent role="alertdialog" aria-label="Reset settings?" aria-describedby="warning">
    <p id="warning">Unsaved settings will be lost.</p>
    <DialogClose><Button>Cancel</Button></DialogClose>
    <Button variant="destructive" onClick={() => location.reload()}>Reset</Button>
  </AlertDialogContent>
</AlertDialog>
```

## API

### AlertDialog

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `id?` | `string` | — | Optional ID for the dialog. If not provided, one will be auto-generated. |

### AlertDialogContent

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `id?` | `string` | — | Override the auto-generated dialog ID. |

## Notes

- Open and close it with DialogTrigger and DialogClose.
- Unlike Dialog, an alert does not close on an outside click. Escape still closes it. Set `closedby="any"` on its content to allow it.

---

_Source: `src/components/alert-dialog/index.tsx`_
