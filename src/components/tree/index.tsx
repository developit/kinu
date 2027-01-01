import {installArrowKeys} from '../../lib/arrow-keys';
import {createSimpleComponent} from '../../lib/create-simple-component';
import type {
  TreeOwnProps,
  TreeGroupOwnProps,
  TreeGroupLabelOwnProps,
  TreeGroupItemsOwnProps,
  TreeItemOwnProps,
} from './types';
import './style.css';

export const Tree = createSimpleComponent<'div', TreeOwnProps>('tree', 'div', {}, installArrowKeys);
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
