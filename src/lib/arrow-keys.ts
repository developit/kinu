import type {TargetedKeyboardEvent} from 'preact';

type KeyEvent = TargetedKeyboardEvent<HTMLElement>;

/**
 * The item Left or Right moves to in the row handling `e`, wrapping at the ends.
 * `focusgroup` can replace this once Safari and Firefox have it.
 */
export function arrowTarget(e: KeyEvent, selector: string, from: unknown = e.target) {
  const dir = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
  const row = e.currentTarget;
  const items = [...row.querySelectorAll<HTMLElement>(selector)];
  const index = items.indexOf(from as HTMLElement);
  // Anything else in the row, such as a search field, keeps its own keys.
  if (dir && index >= 0) return items.at((index + (row.matches(':dir(rtl)') ? -dir : dir)) % items.length);
}

/**
 * Arrow keys for a bar of items that can open menus. Left and Right move along
 * it, and with a menu open they open the next one. Down opens an item's menu.
 */
/*#__NO_SIDE_EFFECTS__*/
export const barKeys = (selector: string) => ({
  // Capture phase, so a consumer's own onKeyDown doesn't replace it.
  onKeyDownCapture(e: KeyEvent) {
    const row = e.currentTarget;
    const target = e.target as HTMLElement;
    const menu = row.querySelector<HTMLElement>(':popover-open');
    let from: unknown = target;
    if (target.matches('[k="item"],dialog')) {
      // handleMenuShortcutsKeydown opens a submenu on Right, and closes one on Left.
      if (e.key === 'ArrowRight' ? target.matches('[k="dropdown"] > [commandfor]') : target.closest('dialog') !== menu) return;
      from = menu?.previousElementSibling;
    }
    const down = e.key === 'ArrowDown' && target.matches(`${selector}[commandfor]`);
    // Down would scroll the page. Left and Right may be Alt+Left, to go back.
    if (down) e.preventDefault();
    const next = down ? target : arrowTarget(e, selector, from);
    if (!next) return;
    menu?.hidePopover();
    next.focus();
    // Clicking an item that doesn't open a menu would activate it.
    if ((down || menu) && next.matches('[commandfor]')) {
      next.click();
      row.querySelector<HTMLElement>(':popover-open [k="item"]:not([disabled])')?.focus();
    }
  },
});
