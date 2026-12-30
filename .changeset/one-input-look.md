---
"kinu": patch
---

`DateInput`, `TimeInput`, `FileInput`, `ColorInput` and `ComboboxInput` now look like `Input`, including its `size`, focus, disabled and invalid styles. They render `k="input"` with their `type`, so CSS that matched `[k="date-input"]` should match `[k="input"][type="date"]`. `Select` uses the page's font in every browser.
