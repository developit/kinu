import {arrowTarget} from '../../lib/arrow-keys';
import {createSimpleComponent} from '../../lib/create-simple-component';
import type {TabListOwnProps, TabPanelOwnProps, TabProps} from './types';
import './style.css';

export const TabList = createSimpleComponent<'div', TabListOwnProps>('tablist', 'div', {
  role: 'tablist',
  // Capture phase, so a consumer's own onKeyDown doesn't replace it.
  onKeyDownCapture(e) {
    arrowTarget(e, '[k="tab"]:not([disabled])')?.focus();
  },
});

/* Only the selected tab is a Tab stop, so the browser enters the list there and
 * leaves it in one step. Without `aria-selected`, every tab stays reachable. */
export function Tab(props: TabProps) {
  const tabIndex = `${props['aria-selected']}` === 'false' ? -1 : 0;
  return <button role="tab" type="button" tabIndex={tabIndex} {...(props as object)} k="tab" />;
}

export const TabPanel = createSimpleComponent<'div', TabPanelOwnProps>(
  'tab-panel',
  'div',
  {role: 'tabpanel'},
);
