import {createSimpleComponent} from '../../lib/create-simple-component';
import type {StackOwnProps} from './types';
import './style.css';
import '../../lib/layout.css';

export const Stack = /*#__PURE__*/ createSimpleComponent<'div', StackOwnProps>('stack', 'div');
