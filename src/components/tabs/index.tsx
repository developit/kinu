import {createSimpleComponent} from '../../lib/create-simple-component';
import type {TabListOwnProps, TabOwnProps, TabPanelOwnProps} from './types';
import './style.css';

export const TabList = createSimpleComponent<'div', TabListOwnProps>('tablist', 'div', {
  role: 'tablist',
  // Capture phase, so a consumer's own onKeyDown doesn't replace it.
  onKeyDownCapture(e) {
    const el = e.currentTarget;
    const tabs = [...el.querySelectorAll<HTMLElement>('[k="tab"]:enabled')];
    let step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (el.matches(':dir(rtl)')) step = -step;
    if (step) tabs[tabs.indexOf(e.target as HTMLElement) + step]?.focus();
  },
});
export const Tab = createSimpleComponent<'button', TabOwnProps>('tab', 'button', {role: 'tab', type: 'button'});
export const TabPanel = createSimpleComponent<'div', TabPanelOwnProps>(
  'tab-panel',
  'div',
  {role: 'tabpanel'},
);
