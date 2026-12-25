import {barKeys} from '../../lib/arrow-keys';
import {createSimpleComponent} from '../../lib/create-simple-component';
import type {MenubarOwnProps, MenubarItemOwnProps} from './types';
import './style.css';

export const Menubar = createSimpleComponent<'nav', MenubarOwnProps>(
  'menubar',
  'nav',
  barKeys('[k="menubar-item"]:not([disabled])'),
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
