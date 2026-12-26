import {createSimpleComponent} from '../../lib/create-simple-component';
import {installMenuShortcuts} from '../../lib/commands';
import type {ListOwnProps} from './types';
import './style.css';

export const List = createSimpleComponent<'div', ListOwnProps>(
  'list',
  'div',
  // Items are reached with the arrow keys, so the list is what Tab stops at.
  {tabIndex: 0},
  installMenuShortcuts,
);
