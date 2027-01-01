import {arrowDirection, arrowTarget} from '../../lib/arrow-keys';
import {createSimpleComponent} from '../../lib/create-simple-component';
import type {
  TreeOwnProps,
  TreeGroupOwnProps,
  TreeGroupLabelOwnProps,
  TreeGroupItemsOwnProps,
  TreeItemOwnProps,
} from './types';
import './style.css';

/* Up and Down move between the rows on show. Right opens a closed group. Left
 * goes out to the nearest open group's label, and closes it when already there. */
export const Tree = createSimpleComponent<'div', TreeOwnProps>('tree', 'div', {
  // Capture phase, so a consumer's own onKeyDown doesn't replace it.
  onKeyDownCapture(e) {
    const row = e.target as HTMLElement;
    const side = arrowDirection(e);
    const next =
      side < 0
        ? row.matches('[k^="tree-l"]') && row.closest('[k="tree-item"][open]')?.firstElementChild
        : side
          ? row.matches(':not([open]) > summary') && row
          : arrowTarget(
              e,
              // Labels and leaves, except in a closed group. Not checkVisibility(),
              // which counts a closing group's rows until its transition ends.
              '[k^="tree-l"]:not([disabled],:not([open]) > [k="tree-group"] *)',
              row,
              e.key === 'ArrowDown' ? 1 : e.key === 'ArrowUp' ? -1 : 0,
            );
    if (!next) return;
    // Or the page would scroll too.
    e.preventDefault();
    if (next === row) row.click();
    else (next as HTMLElement).focus();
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
