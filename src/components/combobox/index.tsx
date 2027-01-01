import {createSimpleComponent} from '../../lib/create-simple-component';
import {placeAt} from '../../lib/commands';
import {filterItems, listKeys} from '../../lib/filter';
import type {
  ComboboxOwnProps,
  ComboboxInputOwnProps,
  ComboboxListOwnProps,
} from './types';
import '../input/style.css';
import './style.css';

export const Combobox = createSimpleComponent<'span', ComboboxOwnProps>(
  'combobox',
  'span',
  // Capture phase, so a consumer's own onKeyDown doesn't replace it.
  {onKeyDownCapture: listKeys},
);

/** A combobox's input or list, from anywhere inside it. */
const part = <T extends HTMLElement>(e: Event, name: 'input' | 'list') =>
  (e.currentTarget as Element).closest('[k="combobox"]')!.querySelector<T>(`[k="combobox-${name}"]`)!;

/* The list opens in the top layer; popover="manual" because dismissal is driven
 * by input blur. */
function openList(e: Event) {
  const el = e.currentTarget as HTMLInputElement;
  const list = part(e, 'list');
  el.ariaActiveDescendantElement = filterItems(el.value, list.querySelectorAll<HTMLElement>('[k="item"]'), e.type !== 'input');
  placeAt(list, el.getBoundingClientRect());
  el.ariaControlsElements = [list];
  list.togglePopover(true);
  el.focus();
}

/* Capture-phase handlers, so a consumer's own onInput/onClick/onFocus/onBlur
 * don't replace them. */
export const ComboboxInput = createSimpleComponent<'input', ComboboxInputOwnProps>(
  'combobox-input',
  'input',
  {
    role: 'combobox',
    'aria-expanded': false,
    onInputCapture: openList,
    onClickCapture: openList,
    onFocusCapture: openList,
    onBlurCapture: (e) => {
      const list = part(e, 'list');
      if (!list.contains(e.relatedTarget as Node | null)) list.togglePopover(false);
    },
  },
);

export const ComboboxList = createSimpleComponent<'dialog', ComboboxListOwnProps>(
  'combobox-list',
  'dialog',
  {
    role: 'listbox' as 'dialog', // Preact's types only allow a dialog role here.
    popover: 'manual',
    onToggle: (e) => {
      part(e, 'input').ariaExpanded = `${e.newState === 'open'}`;
    },
    onMouseDown: (e) => e.preventDefault(),
    onClick: (e) => {
      const item = (e.target as Element).closest?.('[k="item"]');
      if (item) {
        e.preventDefault();
        const input = part<HTMLInputElement>(e, 'input');
        input.value = (item as HTMLButtonElement).value || item.textContent || '';
        input.dispatchEvent(new Event('input', {bubbles: true}));
        input.focus();
      }
      (e.currentTarget as HTMLDialogElement).togglePopover(false);
    },
  },
);
