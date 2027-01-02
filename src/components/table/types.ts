import type {JSX} from 'preact';
import type {BaseProps} from '../../types/component-props';

export interface TableOwnProps extends BaseProps {
  /**
   * Keep the header visible while the table's container scrolls.
   */
  sticky?: boolean;

  /**
   * Keep the first column visible while the table's container scrolls sideways.
   */
  pinned?: boolean;

  /**
   * Highlight rows that have a checked `Checkbox` or `Radio`.
   */
  selectable?: boolean;
}

export type TableProps = TableOwnProps &
  Omit<JSX.IntrinsicElements['table'], keyof TableOwnProps>;
