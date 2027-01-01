import {itemsIn} from './arrow-keys';
import type {TargetedKeyboardEvent} from 'preact';

/**
 * Filter a list of items by text match, hiding non-matches.
 * When autoSelect is true (default), clears selection and selects the first match.
 * Returns the first match. Used by both Combobox and Listbox.
 */
export function filterItems(
  value: string,
  items: NodeListOf<HTMLElement> | HTMLElement[],
  showAll?: boolean,
  autoSelect = true,
) {
  const query = value.toLowerCase();
  let first: Element | undefined;
  for (const item of items) {
    const match = item.textContent!.toLowerCase().includes(query);
    item.style.display = showAll || match ? '' : 'none';
    if (autoSelect) {
      item.role = 'option';
      item.toggleAttribute('selected', match && !first);
    }
    if (match) first ||= item;
  }
  return first;
}

/**
 * Keys for a combobox or listbox. Focus stays in the input, and the [selected]
 * item is a pseudo-focus.
 */
export function listKeys(e: TargetedKeyboardEvent<HTMLElement>) {
  const list = e.currentTarget.querySelector<HTMLElement>(':popover-open,[k=listbox-list]');
  const dir = e.key === 'ArrowDown' ? 1 : e.key === 'ArrowUp' ? -1 : 0;
  // A combobox's list is a manual popover, which Escape doesn't close by itself.
  // Claim the key, so a dialog around it stays open.
  const closes = e.key === 'Escape' && list?.popover;
  if (!list || !(dir || closes || e.key === 'Enter')) return;
  e.preventDefault();
  if (closes) return list.hidePopover();
  const items = itemsIn(list);
  const index = items.findIndex((item) => item.matches('[selected]'));
  // With nothing selected, Enter runs the first match.
  if (!dir) return items[index < 0 ? 0 : index]?.click();
  const next = items[index < 0 ? (dir > 0 ? 0 : items.length - 1) : index + dir];
  if (!next) return;
  // Not items[index]: a filtered-out item may still have the attribute.
  list.querySelector('[selected]')?.removeAttribute('selected');
  next.toggleAttribute('selected', true);
  // What a screen reader announces.
  (e.target as Element).ariaActiveDescendantElement = next;
}
