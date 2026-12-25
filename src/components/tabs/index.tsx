import {arrowTarget} from '../../lib/arrow-keys';
import {createSimpleComponent} from '../../lib/create-simple-component';
import type {TabListOwnProps, TabOwnProps, TabPanelOwnProps} from './types';
import './style.css';

export const TabList = createSimpleComponent<'div', TabListOwnProps>('tablist', 'div', {
  role: 'tablist',
  // Capture phase, so a consumer's own onKeyDown doesn't replace it.
  onKeyDownCapture(e) {
    arrowTarget(e, '[k="tab"]:not([disabled])')?.focus();
  },
});
export const Tab = createSimpleComponent<'button', TabOwnProps>('tab', 'button', {role: 'tab', type: 'button'});
export const TabPanel = createSimpleComponent<'div', TabPanelOwnProps>(
  'tab-panel',
  'div',
  {role: 'tabpanel'},
);
