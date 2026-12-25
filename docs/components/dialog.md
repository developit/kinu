# Dialog

Composable modal built on the native `<dialog>` element.

## Usage

```tsx
import {Button, Dialog, DialogClose, DialogContent, DialogTrigger} from 'kinu';

<Dialog>
  <DialogTrigger><Button>Delete project</Button></DialogTrigger>
  <DialogContent aria-labelledby="confirm-title">
    <h2 id="confirm-title">Delete this project?</h2>
    <DialogClose><Button variant="outline">Cancel</Button></DialogClose>
    <form method="dialog">
      <Button type="submit" variant="destructive" value="delete">Delete</Button>
    </form>
  </DialogContent>
</Dialog>
```

## API

### Dialog

Provides context without rendering an element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `id?` | `string` | — | Optional ID for the dialog. If not provided, one will be auto-generated. |

### DialogTrigger

Decorates its child. Pass a single element that accepts the forwarded props.

### DialogContent

Renders a `<dialog>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `id?` | `string` | — | Override the auto-generated dialog ID. |

### DialogClose

Decorates its child. Pass a single element that accepts the forwarded props.

## Notes

- For an alert that needs an answer, set `role="alertdialog"` and `closedby="closerequest"` on DialogContent. An outside click then leaves it open, and Escape still closes it.
- Use DialogTrigger to open the modal. Dialog itself supplies the shared ID and renders no element.
- Put native dialog props such as onClose on DialogContent. With method="dialog", inspect event.currentTarget.returnValue on close. A form submission closes the dialog without sending a network request.
- For programmatic control on Preact 11, put a ref on DialogContent and call showModal() or close(). The native open attribute alone does not guarantee modality.

---

_Source: `src/components/dialog/index.tsx`_
