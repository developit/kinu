# File Input

Native file input with a styled button for selecting local files.

## Usage

```tsx
import {FileInput} from 'kinu';

<FileInput aria-label="Photo" accept="image/*" />
```

## API

### FileInput

Renders an `<input>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `onChange?` | `native input.onChange` | — | Change handler called when the user selects files. |
| `accept?` | `string` | — | Allowed file types as MIME types or extensions (e.g. "image/*" or ".pdf"). |
| `multiple?` | `boolean` | — | Allow selecting multiple files. |
| `disabled?` | `boolean` | — | Disable the input. |
| `name?` | `string` | — | Input name used for form submissions. |
| `dropzone?` | `boolean` | — | A large area to drop files on. |

## Notes

- Sets type="file" for you and forwards all native input props.
- Use the accept prop to restrict selectable file types.
- Use capture="user" or capture="environment" to invoke the camera on mobile.
- `dropzone` makes it a large area to drop files on. Chrome does not apply `accept` to dropped files, so check their types.

---

_Source: `src/components/file-input/index.tsx`_
