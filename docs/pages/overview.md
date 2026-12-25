# Kinu overview

Install `kinu` and its peer `preact` with `pnpm add kinu preact`. Use Preact JSX and import `kinu/style.css` once at the application entry. Import components by name from `kinu`. There is no provider or component-specific stylesheet to install.

```tsx
import 'kinu/style.css';
import {Button, Field, Input, Switch} from 'kinu';

export function Settings() {
  return (
    <form method="post" style={{display: 'grid', gap: '1rem'}}>
      <Field>
        <Field.Label>Email <Input type="email" name="email" required /></Field.Label>
      </Field>
      <label><Switch name="updates" /> Product updates</label>
      <Button type="submit">Save settings</Button>
    </form>
  );
}
```

## Building with Kinu

Use Kinu components in JSX. Kinu adds the `k` attribute internally. Never set it yourself. The native elements described below explain browser behavior and which props to use. Use native HTML directly for elements Kinu does not provide.

- Start with semantic HTML. Use native form validation and FormData when values are only needed at submit time. For live text use `onInput={e => setText(e.currentTarget.value)}`. For checkboxes and switches read `e.currentTarget.checked` in `onChange`. Give every control a label.
- Button defaults to `type="button"`. Pass `type="submit"` explicitly. With `href` it renders an anchor. Omit a variant or size for its default appearance. Use `disabled` as well as `loading` while submitting.
- Choose Select with native option children for a fixed set, Combobox for filterable text suggestions, Listbox for an always-visible filterable list, DropdownMenu for actions. Use Item for rows and Item.Field for an embedded control.
- Use Dialog for modal work, Popover for anchored content, Sheet for a side panel and Drawer for a bottom panel. Let triggers handle opening. Give a trigger or close decorator one actionable child such as Button. Put the close control inside the content. Give dialogs an accessible name.
- For an external command button use `command="show-modal" commandFor="help"` with `<Dialog id="help">`. Use Dialog.Trigger for the usual case, including the fallback for browsers without commands. SidebarTrigger also takes `commandFor` matching the Sidebar ID.
- Follow each example's exact names. Import `Dialog` and use `Dialog.Trigger`, but import `PopoverTrigger` directly. Avoid guessing APIs such as `asChild`, `onOpenChange` or `onValueChange`.
- Use plain HTML and CSS grid or flex for layout. Scope `--k-*` custom properties to a container. Color tokens hold HSL channels, for example `color: hsl(var(--k-foreground))`. Set `data-color-scheme="dark"` or `"light"` on html, or omit it for the OS preference.
- In Preact 11 a ref on a DOM-backed component reaches its element. Preact 10 function component refs resolve to the component instance. Put a dialog ref on Dialog.Content, since Dialog only provides context.
