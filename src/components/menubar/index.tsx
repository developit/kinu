import type {TargetedFocusEvent} from 'preact';
import {arrowTarget} from '../../lib/arrow-keys';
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

/* Left and Right move along the bar, and with a menu open they open the next
 * one. Down opens an item's menu. */
export const Menubar = createSimpleComponent<'nav', MenubarOwnProps>('menubar', 'nav', {
  onFocusCapture: tabStops,
  onBlurCapture: tabStops,
  // Capture phase, so a consumer's own onKeyDown doesn't replace it.
  onKeyDownCapture(e) {
    const bar = e.currentTarget;
    const target = e.target as HTMLElement;
    const menu = bar.querySelector<HTMLElement>(':popover-open');
    const down = e.key === 'ArrowDown' && target.matches(`${items}[commandfor]`);
    let from: unknown = target;
    if (target.matches('[k="item"],dialog')) {
      // handleMenuShortcutsKeydown opens a submenu on Right, and closes one on Left.
      if (e.key === 'ArrowRight' ? target.matches('[k="dropdown"] > [commandfor]') : target.closest('dialog') !== menu) return;
      from = menu?.previousElementSibling;
    }
    const next = down ? target : arrowTarget(e, items, from);
    if (!next) return;
    menu?.hidePopover();
    next.focus();
    // Clicking an item that doesn't open a menu would activate it.
    if ((down || menu) && next.matches('[commandfor]')) {
      // Or Down would scroll the page.
      e.preventDefault();
      next.click();
      bar.querySelector<HTMLElement>(':popover-open [k="item"]:not([disabled])')?.focus();
    }
  },
});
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
