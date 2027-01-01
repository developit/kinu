# Tabs

TabList, Tab, and TabPanel wrappers using aria attributes.

## Usage

```tsx
import {Tab, TabList, TabPanel} from 'kinu';

<>
  <TabList aria-label="Settings">
    <Tab id="account" aria-selected="true" aria-controls="profile">Account</Tab>
    <Tab id="billing" aria-selected="false" aria-controls="plan">Billing</Tab>
  </TabList>
  <TabPanel id="profile" aria-labelledby="account">Profile</TabPanel>
  <TabPanel id="plan" aria-labelledby="billing" hidden>Plan</TabPanel>
</>
```

## API

### TabList

Renders a `<div>`.

### Tab

Renders a `<button>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `aria-selected?` | `'true' \| 'false' \| boolean` | — | Marks the tab as selected. |
| `disabled?` | `boolean` | — | Disable tab interactions. |

### TabPanel

Renders a `<div>`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `hidden?` | `boolean` | — | Hide the panel when inactive. |

## Notes

- Sets the tab roles for you. Arrow keys move focus between tabs, and Enter or Space chooses one.
- Tab stops once, on the selected tab, so keep one tab selected. Tabs without `aria-selected` are all Tab stops.
- Selection is yours: on click, update aria-selected and the hidden state of the matching panel.

---

_Source: `src/components/tabs/index.tsx`_
