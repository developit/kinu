import {createSimpleComponent} from '../../lib/create-simple-component';
import type {GridOwnProps} from './types';
import './style.css';
import '../../lib/layout.css';

export const Grid = /*#__PURE__*/ createSimpleComponent<'div', GridOwnProps>('grid', 'div');
