import {createSimpleComponent} from '../../lib/create-simple-component';
import type {BreadcrumbOwnProps} from './types';
import './style.css';

export const Breadcrumb = createSimpleComponent<'nav', BreadcrumbOwnProps>('breadcrumb', 'nav');
