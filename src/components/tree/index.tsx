import {createSimpleComponent} from '../../lib/create-simple-component';
import type {
  TreeOwnProps,
  TreeGroupOwnProps,
  TreeGroupLabelOwnProps,
  TreeGroupItemsOwnProps,
  TreeItemOwnProps,
} from './types';
import './style.css';

/* Up and Down move between the rows on show. Left goes out to the nearest open
 * group's label and Right goes in, toggling the group when that's this row. */
export const Tree = createSimpleComponent<'div', TreeOwnProps>('tree', 'div', {
  // Capture phase, so a consumer's own onKeyDown doesn't replace it.
  onKeyDownCapture(e) {
    const row = e.target as HTMLElement;
    // Labels and leaves, except in a closed group. Not checkVisibility(), which
    // counts a closing group's rows until its transition ends.
    const rows = [
      ...e.currentTarget.querySelectorAll<HTMLElement>(
        '[k^="tree-l"]:not([disabled],:not([open]) > [k="tree-group"] *)',
      ),
    ];
    const index = rows.indexOf(row);
    // Anything else in the tree, such as a text field, keeps its own keys.
    if (index < 0) return;
    const down = rows[index + 1];
    const out = row.closest('[k="tree-item"][open]')?.firstElementChild as HTMLElement | undefined;
    const into = out === row ? down : row.matches('summary') && row;
    const rtl = row.matches(':dir(rtl)');
    const next = {
      ArrowUp: rows[index - 1],
      ArrowDown: down,
      ArrowLeft: rtl ? into : out,
      ArrowRight: rtl ? out : into,
    }[e.key];
    if (!next) return;
    // Or the page would scroll too.
    e.preventDefault();
    if (next === row) row.click();
    else next.focus();
  },
});
export const TreeGroup = createSimpleComponent<'details', TreeGroupOwnProps>(
  'tree-item',
  'details',
);
export const TreeGroupLabel = createSimpleComponent<'summary', TreeGroupLabelOwnProps>(
  'tree-label',
  'summary',
);
export const TreeGroupItems = createSimpleComponent<'div', TreeGroupItemsOwnProps>(
  'tree-group',
  'div',
);
export const TreeItem = createSimpleComponent<'button', TreeItemOwnProps>(
  'tree-leaf',
  'button',
  {type: 'button'},
);
