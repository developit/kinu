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

}

export type ProgressProps = ProgressOwnProps &
  Omit<JSX.IntrinsicElements['progress'], keyof ProgressOwnProps>;
