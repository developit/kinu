---
"kinu": minor
---

Add ViewStack and ViewStack.View: retained screens with CSS scroll-snap navigation, native swipes and progressive parallax effects. Navigation is focus — focusing a view (or any command targeting it) scrolls to it natively, with no browser-history integration. Views other than the first render on their first visit, or up front with `open`; the deepest open view is the initial scroll position. Inactive views' content is inert.

Default touch swipes to back-only, with the forwarded `swipe="both"` prop enabling forward swipes through CSS.
