import {createSimpleComponent} from '../../lib/create-simple-component';
import {installMenuShortcuts} from '../../lib/commands';
import {filterItems} from '../../lib/filter';
import type {
  ListboxOwnProps,
  ListboxInputOwnProps,
  ListboxListOwnProps,
} from './types';
import './style.css';

export const Listbox = createSimpleComponent<'div', ListboxOwnProps>(
  'listbox',
  'div',
  {},
  installMenuShortcuts,
);

export const ListboxInput = createSimpleComponent<'input', ListboxInputOwnProps>('listbox-input', 'input', {
  // Capture phase, so a consumer's own onInput doesn't replace it.
  onInputCapture(e) {
    const el = e.currentTarget;
    const items = el.closest('[k="listbox"]')?.querySelectorAll<HTMLElement>('[k="item"]');
    if (items) filterItems(el.value, items, false, false);
  },
});

export const ListboxList = createSimpleComponent<'div', ListboxListOwnProps>(
  'listbox-list',
  'div',
);
