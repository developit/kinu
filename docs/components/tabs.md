# Tabs

TabList, Tab, and TabPanel wrappers using aria attributes.

## Usage

```tsx
import {Tab, TabList, TabPanel} from 'kinu';

<>
  <TabList role="tablist" aria-label="Settings">
    <Tab type="button" role="tab" id="account" aria-selected="true" aria-controls="profile">Account</Tab>
    <Tab type="button" role="tab" id="billing" aria-selected="false" aria-controls="plan" tabIndex={-1}>Billing</Tab>
  </TabList>
  <TabPanel role="tabpanel" id="profile" aria-labelledby="account">Profile</TabPanel>
  <TabPanel role="tabpanel" id="plan" aria-labelledby="billing" hidden>Plan</TabPanel>
</>
```

## API

### `TabList` → `<div k="tablist">`

### `Tab` → `<button k="tab">`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `aria-selected?` | `'true' \| 'false' \| boolean` | — | Marks the tab as selected. |
| `disabled?` | `boolean` | — | Disable tab interactions. |

### `TabPanel` → `<div k="tab-panel">`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `hidden?` | `boolean` | — | Hide the panel when inactive. |

## Notes

- This example shows initial markup. These are styled elements. Implement selection, arrow-key focus and click handling in your app. Keep aria-selected, tabIndex and the corresponding panel hidden state synchronized.

---

_Source: `src/components/tabs/index.tsx`_
