import type {JSX} from 'preact';
import type {BaseProps} from '../../types/component-props';

export interface TableOwnProps extends BaseProps {
  /**
   * Keep the header visible while the table's container scrolls.
   */
  sticky?: boolean;
}

export type TableProps = TableOwnProps &
  Omit<JSX.IntrinsicElements['table'], keyof TableOwnProps>;
