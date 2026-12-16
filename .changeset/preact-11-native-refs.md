---
"kinu": minor
---

Support Preact 11, and drop Kinu's ref-forwarding shim in favour of Preact 11's native `ref`-as-prop for function components.

The peer dependency is now `preact@^10.26.8 || ^11.0.0`. The `options._diff` hook and `forwardRef()` tagging are gone, which
shrinks a single-component bundle by ~25% gzipped and removes Kinu's only global `options` hook.

**Preact 10:** components still render and their types still check, but `ref` on a Kinu component no longer reaches the DOM
element — it resolves to the component instance, as with any Preact 10 function component. Upgrade to Preact 11 to forward refs.
