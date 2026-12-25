import {createSimpleComponent} from '../../lib/create-simple-component';
import type {RowOwnProps} from './types';
import './style.css';
import '../../lib/layout.css';

export const Row = /*#__PURE__*/ createSimpleComponent<'div', RowOwnProps>('row', 'div');
