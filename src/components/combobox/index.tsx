import {createSimpleComponent} from '../../lib/create-simple-component';
import {installMenuShortcuts, placeAt} from '../../lib/commands';
import {filterItems} from '../../lib/filter';
import {Item} from '../item';
import type {
  ComboboxOwnProps,
  ComboboxInputOwnProps,
  ComboboxListOwnProps,
} from './types';
import './style.css';

const ComboboxBase = createSimpleComponent<'span', ComboboxOwnProps>(
  'combobox',
  'span',
  {},
  installMenuShortcuts,
);

const getList = (el: Element) =>
  el.closest('[k="combobox"]')!.querySelector<HTMLDialogElement>('[k="combobox-list"]')!;

/* The list opens in the top layer; popover="manual" because dismissal is driven
 * by input blur. */
function openList(e: Event) {
  const el = e.currentTarget as HTMLInputElement;
  const list = getList(el);
  filterItems(el.value, list.querySelectorAll<HTMLElement>('[k="item"]'), e.type !== 'input');
  placeAt(list, el.getBoundingClientRect());
  el.ariaActiveDescendantElement = list.querySelector('[selected]');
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
      const list = getList(e.currentTarget);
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
      const list = e.currentTarget;
      const input = list.closest('[k="combobox"]')!.querySelector('[k="combobox-input"]')!;
      input.ariaControlsElements = [list];
      input.ariaExpanded = `${e.newState === 'open'}`;
    },
    onMouseDown: (e) => e.preventDefault(),
    onClick: (e) => {
      const item = (e.target as Element).closest?.('[k="item"]');
      if (item) {
        e.preventDefault();
        const combobox = e.currentTarget.closest('[k="combobox"]');
        const input = combobox?.querySelector<HTMLInputElement>('[k="combobox-input"]');
        if (input) {
          input.value = (item as HTMLButtonElement).value || item.textContent || '';
          input.dispatchEvent(new Event('input', {bubbles: true}));
          input.focus();
        }
      }
      (e.currentTarget as HTMLDialogElement).togglePopover(false);
    },
  },
);

/** @deprecated Use `Item` instead. */
export const ComboboxOption = Item;

type ComboboxComponent = typeof ComboboxBase & {
  Input: typeof ComboboxInput;
  List: typeof ComboboxList;
  Item: typeof Item;
  /** @deprecated Use `Item` or `Combobox.Item` instead. */
  Option: typeof Item;
};

export const Combobox: ComboboxComponent = Object.assign(ComboboxBase, {
  Input: ComboboxInput,
  List: ComboboxList,
  Item,
  Option: Item,
});
