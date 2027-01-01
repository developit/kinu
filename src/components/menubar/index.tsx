import type {TargetedFocusEvent} from 'preact';
import {installArrowKeys} from '../../lib/arrow-keys';
import {createSimpleComponent} from '../../lib/create-simple-component';
import type {MenubarOwnProps, MenubarItemOwnProps} from './types';
import './style.css';

const items = '[k="menubar-item"]:not([disabled])';

/* Makes the bar one Tab stop while focus is on an item. The rest get theirs back
 * on blur, so the bar stays reachable if the last item used is disabled or goes. */
function tabStops(e: TargetedFocusEvent<HTMLElement>) {
  const target = e.target as HTMLElement;
  if (!target.matches(items)) return;
  for (const item of e.currentTarget.querySelectorAll<HTMLElement>(items)) {
    item.tabIndex = e.type === 'focus' && item !== target ? -1 : 0;
  }
}

export const Menubar = createSimpleComponent<'nav', MenubarOwnProps>(
  'menubar',
  'nav',
  {onFocusCapture: tabStops, onBlurCapture: tabStops},
  installArrowKeys,
);
export const MenubarItem = createSimpleComponent<'button', MenubarItemOwnProps>(
  'menubar-item',
  'button',
  {
    type: 'button',
    onMouseEnterCapture(e) {
      const el = e.currentTarget
        .closest('[k="menubar"]')
        ?.querySelector('[k="dropdown"]:not(:hover) > :popover-open');
      // Only what opens a menu: clicking any other item would activate it.
      if (el && e.currentTarget.matches('[commandfor]')) e.currentTarget.click();
    },
  },
);
