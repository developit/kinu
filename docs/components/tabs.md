# Tabs

TabList, Tab, and TabPanel wrappers using aria attributes.

## Usage

```tsx
import {Tab, TabList, TabPanel} from 'kinu';

<TabList>
  <Tab aria-selected="true">Account</Tab>
  <Tab aria-selected="false">Password</Tab>
</TabList>
<TabPanel aria-label="Account">Account settings</TabPanel>
```

## Exports

| Name | Description | Rendered HTML |
| --- | --- | --- |
| TabList | Tab container | `<div k="tablist">` |
| Tab | Tab trigger | `<button k="tab">` |
| TabPanel | Tab content | `<div k="tab-panel">` |

## Props

### TabProps

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| aria-selected | `boolean | "true" | "false"` | — | Marks the tab as selected. |
| disabled | `boolean` | — | Disable tab interactions. |

### TabPanelProps

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| hidden | `boolean` | — | Hide the panel when inactive. |

## Notes

- Control selection state by toggling aria-selected.
- Sets the tab roles for you. Arrow keys move focus between tabs, and Enter or Space chooses one.
- TabPanel toggles the hidden attribute so CSS handles transitions.

---

_Source: `src/components/tabs/index.tsx`
