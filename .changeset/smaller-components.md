---
"kinu": patch
---

Smaller components. Importing only `Button` now costs 178 B of gzipped JS instead of 260 B, `Dialog` 1,041 B instead of 1,186 B, and `SidebarTrigger` 356 B instead of 1,562 B. Components with default props, such as `Button`, `Input` and `Item`, also re-render in less than half the time.

`Slider` now fills correctly when `min` isn't 0, when `value` changes from outside, and before hydration.
