---
"kinu": minor
---

Add `Stack`, `Row`, `Grid`, `TagsInput`, `Rating`, `Stepper`, `Indicator` and `Code`.

`ScrollArea` gains `stick`, which keeps chats and logs scrolled to the bottom using only CSS. A `Listbox` inside `Dialog.Content` is now styled as a command palette, where Enter runs the first match.

Fix Listbox and Combobox keyboard navigation getting stuck when the current or first item is filtered out or disabled.

`Field.Error` is now hidden until its field is invalid (`:user-invalid`, or an `invalid` attribute on the control).
