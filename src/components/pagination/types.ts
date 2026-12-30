import type {JSX} from 'preact';
import type {BaseProps} from '../../types/component-props';

export interface PaginationOwnProps extends BaseProps {}

export type PaginationProps = PaginationOwnProps &
  Omit<JSX.IntrinsicElements['nav'], keyof PaginationOwnProps>;
