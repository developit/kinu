import {once} from './commands';

/* What owns a set of items. Arrows move between the ones it holds directly. */
const SCOPE = 'dialog,nav[k],[k=list],[k=listbox-list],[k=tree],[k=tablist],[k=date-picker]';
const ITEM =
  ':is([k=item],[k=tab],[k=menubar-item],[k=navigation-menu-link],[k^=tree-l],[k=date-picker] > input):not([disabled],details:not([open]) > :not(summary) *)';
/* The first child of a <details> or a menu is what opens it. */
const GROUP = ':is(details,[k=dropdown])';
const OPENER = `${GROUP} > :first-child`;

/** The items a scope can reach: not those of a scope inside it, or filtered out. */
export const itemsIn = (scope: Element) =>
  [...scope.querySelectorAll<HTMLElement>(ITEM)].filter(
    (item) => item.closest(SCOPE) === scope && item.style.display !== 'none',
  );

/** What opens the innermost open group around an element. That can be the element itself. */
const openerOf = (el: Element) =>
  el.closest(`${GROUP}:is([open],:has(> :is([open],:popover-open)))`)?.firstElementChild as HTMLElement | undefined;

export const installArrowKeys = /*#__PURE__*/ once(() => addEventListener('keydown', handleKeydown));

/*
 * Along the axis its items are laid out on, a scope's arrows move between them.
 * Across it, forward opens the item's group and back goes out to what opened
 * this one. Left and Right that a menu has no use for go to the bar it's in.
 */
function handleKeydown(e: KeyboardEvent) {
  const start = e.target as HTMLElement;
  const sideways = /t$/.test(e.key);
  let dir = /^Arrow[DR]/.test(e.key) ? 1 : /^Arrow/.test(e.key) ? -1 : 0;
  // A combobox or listbox has its own.
  if (!dir || e.defaultPrevented) return;
  if (sideways && start.matches(':dir(rtl)')) dir = -dir;

  for (let from: HTMLElement | undefined = start; from; ) {
    const scope: HTMLElement | null = from.closest<HTMLElement>(SCOPE);
    const items = scope ? itemsIn(scope) : [];
    const index = items.indexOf(from);
    // Anything else in there, such as a text field, keeps its own keys. But Up
    // and Down go from a menu's search field to its items.
    if (!items[0] || (index < 0 && from !== scope && (sideways || !scope!.matches('[command]')))) return;
    const grid = scope!.matches('[k=date-picker]');
    const along = grid || sideways === scope!.matches('nav,[k=tablist]');
    const out = from !== start;
    const opener = openerOf(from);
    let next: HTMLElement | undefined;
    // In a grid, Up and Down go to the next item in the same column.
    if (grid) {
      let i = index;
      do next = items[(i += dir)];
      while (next && !sideways && next.offsetLeft !== from.offsetLeft);
      next ||= from;
    }
    // Bars wrap, and menus stop at their ends.
    else if (along) next = items[index < 0 ? (dir > 0 ? 0 : items.length - 1) : sideways ? (index + dir + items.length) % items.length : index + dir] || from;
    else if (out ? dir < 0 : from.matches(OPENER) && (opener === from) === dir < 0) next = from;
    if (next) {
      e.preventDefault();
      const menu = from.nextElementSibling as HTMLElement | null;
      if (out && menu?.popover) menu.hidePopover();
      next.focus();
      // Across, that's this group. Along a bar, it's the next menu, to replace
      // the one that was open.
      if (along === out && next.matches(OPENER)) {
        next.click();
        // A menu takes focus as it opens, and a <details> doesn't.
        const opened = document.activeElement!;
        if (opened !== next) itemsIn(opened)[0]?.focus();
      }
      return;
    }
    from = dir > 0 ? openerOf(scope!) : opener;
  }
}
