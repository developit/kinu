import type {JSX} from 'preact';
import type {BaseProps} from '../../types/component-props';

export interface BreadcrumbOwnProps extends BaseProps {}

export type BreadcrumbProps = BreadcrumbOwnProps &
  Omit<JSX.IntrinsicElements['nav'], keyof BreadcrumbOwnProps>;
