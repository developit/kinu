---
"kinu": minor
---

Support Preact 11. The peer dependency is now `preact@^10.26.8 || ^11.0.0`, and Kinu no longer installs a global `options` hook.

On Preact 11, `ref` on a component reaches its DOM element. **On Preact 10 it no longer does:** it resolves to the component instance, like any Preact 10 function component. Everything else still works on Preact 10.
