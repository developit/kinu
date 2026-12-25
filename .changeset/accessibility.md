---
"kinu": minor
---

Accessibility fixes across the library.

- **Chip** renders a `<span>` unless it has `onClick` or is a trigger, and **Chip.Button** is a real `<button>`, so removing a chip works from the keyboard. **Breaking:** a chip can no longer have both.
- **Tabs** set their own roles, and arrow keys move between them.
- **Combobox** and **Listbox** announce the highlighted option to screen readers, and a `selected` **Item** is announced as current.
- **List** can be reached with Tab, **Toggle** announces its unpressed state, and toasts are announced.
- **Focus** is a visible ring everywhere, replacing the button's faint glow and colour-only focus on menu items.
- **Colours**: the status, destructive and muted tokens reach 4.5:1 in light and dark. Success and warning fills now carry dark text, and `--k-destructive-text` colours destructive text, borders and marks.
- **Breaking: Field.Error** stays hidden until a control in its field fails validation or has the `invalid` attribute. To show an error from your server, set `invalid` on the control. Checkbox, Select and Textarea show an invalid state.
- Forced colors, increased contrast and reduced motion now cover every component.
