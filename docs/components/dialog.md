# Dialog

Composable modal built on the native `<dialog>` element.

## Usage

```tsx
import {Button, Dialog} from 'kinu';

<Dialog>
  <Dialog.Trigger><Button>Delete project</Button></Dialog.Trigger>
  <Dialog.Content aria-labelledby="confirm-title">
    <h2 id="confirm-title">Delete this project?</h2>
    <Dialog.Close><Button variant="outline">Cancel</Button></Dialog.Close>
    <form method="dialog">
      <Button type="submit" variant="destructive" value="delete">Delete</Button>
    </form>
  </Dialog.Content>
</Dialog>
```

## API

### Dialog

Provides context without rendering an element.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `id?` | `string` | — | Optional ID for the dialog. If not provided, one will be auto-generated. |

### Dialog.Trigger

Decorates its child. Pass a single element that accepts the forwarded props.

### Dialog.Content

Renders a `<dialog>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `id?` | `string` | — | Override the auto-generated dialog ID. |

### Dialog.Close

Decorates its child. Pass a single element that accepts the forwarded props.

## Notes

- Use Dialog.Trigger to open the modal. Dialog itself supplies the shared ID and renders no element.
- Put native dialog props such as onClose on Dialog.Content. With method="dialog", inspect event.currentTarget.returnValue on close. A form submission closes the dialog without sending a network request.
- For programmatic control on Preact 11, put a ref on Dialog.Content and call showModal() or close(). The native open attribute alone does not guarantee modality.

---

_Source: `src/components/dialog/index.tsx`_
