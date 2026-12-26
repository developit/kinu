---
"kinu": minor
---

**Breaking:** every part has one flat name, so `Dialog.Trigger` is now `DialogTrigger`, `Field.Error` is `FieldError`, `Chip.Button` is `ChipButton`, and so on for AlertDialog, Avatar, Combobox, Drawer, Item, Listbox, Sheet, Timeline and Tree. Use `Item` in place of `List.Item`, `DropdownMenuItem`, `ContextMenuItem`, `ComboboxOption` and `ListboxOption`, and `Label` in place of `Field.Label`. An app no longer pays for parts it doesn't use.
