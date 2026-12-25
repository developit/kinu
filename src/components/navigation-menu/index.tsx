import {arrowTarget} from '../../lib/arrow-keys';
import {createSimpleComponent} from '../../lib/create-simple-component';
import type {
  NavigationMenuOwnProps,
  NavigationMenuListOwnProps,
  NavigationMenuItemOwnProps,
  NavigationMenuLinkOwnProps,
} from './types';
import './style.css';

export const NavigationMenu = createSimpleComponent<
  'nav',
  NavigationMenuOwnProps
>('navigation-menu', 'nav', {
  // Capture phase, so a consumer's own onKeyDown doesn't replace it.
  onKeyDownCapture(e) {
    arrowTarget(e, '[k="navigation-menu-link"]:not(dialog *)')?.focus();
  },
});
export const NavigationMenuList = createSimpleComponent<
  'ul',
  NavigationMenuListOwnProps
>('navigation-menu-list', 'ul');
export const NavigationMenuItem = createSimpleComponent<
  'li',
  NavigationMenuItemOwnProps
>('navigation-menu-item', 'li');
export const NavigationMenuLink = createSimpleComponent<
  'a',
  NavigationMenuLinkOwnProps
>('navigation-menu-link', 'a');
