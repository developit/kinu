# Sidebar

Responsive sidebar dialog that collapses on mobile.

## Usage

```tsx
import {Sidebar, SidebarTrigger} from 'kinu';

<>
  <SidebarTrigger commandFor="app-sidebar">Toggle</SidebarTrigger>
  <Sidebar id="app-sidebar"><nav><a href="/">Home</a></nav></Sidebar>
</>
```

## API

### `Sidebar` → `<dialog k="sidebar">`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `id?` | `string` | — | Optional ID for the sidebar dialog. |

### `SidebarTrigger` → `<button k="sidebar-trigger">`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `commandFor?` | `string` | — | Target sidebar ID to control. |

## Notes

- Renders a `<dialog>` so it can slide in as a modal on small screens.
- Match SidebarTrigger commandFor to the Sidebar id.
- In its mobile modal mode on touch devices the sidebar is swipeable — swipe left to dismiss. The gesture is native CSS scroll-snapping, so momentum and snap-back come from the browser.
- Lays out as a grid, so direct children stack as rows. In the swipe mode the last child fills the remaining height and scrolls, which suits a fixed header followed by scrolling navigation.

---

_Source: `src/components/sidebar/index.tsx`_
