import type {JSX} from 'preact';

export interface ProgressOwnProps {
  /**
   * Current progress value.
   */
  value?: number;

  /**
   * Maximum progress value.
   */
  max?: number;

  /**
   * Optional styling hook. Omit value for native indeterminate semantics.
   */
  'data-state'?: 'indeterminate';

}

export type ProgressProps = ProgressOwnProps &
  Omit<JSX.IntrinsicElements['progress'], keyof ProgressOwnProps>;
