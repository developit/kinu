import {createSimpleComponent} from '../../lib/create-simple-component';
import type {ThreadOwnProps} from './types';
import './style.css';

/** Message list. `scrollable` makes it stick to the bottom (see style.css). */
export const Thread = createSimpleComponent<'div', ThreadOwnProps>('thread', 'div');
