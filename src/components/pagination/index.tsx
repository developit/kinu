import {createSimpleComponent} from '../../lib/create-simple-component';
import type {PaginationOwnProps} from './types';
import './style.css';

export const Pagination = createSimpleComponent<'nav', PaginationOwnProps>('pagination', 'nav');
