# Input Group

Compact fieldset wrapper for joined controls like input and button rows.

## Usage

```tsx
import {Button, Input, InputGroup} from 'kinu';

<InputGroup>
  <Input aria-label="Search" placeholder="Search" />
  <Button variant="outline">Go</Button>
</InputGroup>
```

## API

### `InputGroup` → `<fieldset k="input-group">`

## Notes

- Uses CSS-only border and radius joining for grouped controls.
- Works with both kinu primitives and native form elements.

---

_Source: `src/components/input-group/index.tsx`_
