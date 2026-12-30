import type {JSX} from 'preact';
import type {InputSize} from '../input/types';

export interface TimeInputOwnProps {
  /**
   * Current time value in HH:MM or HH:MM:SS format.
   */
  value?: JSX.IntrinsicElements['input']['value'];

  /**
   * Change handler for time input.
   */
  onChange?: JSX.IntrinsicElements['input']['onChange'];

  /**
   * Disable the input.
   */
  disabled?: boolean;

  /**
   * Input name used for form submissions.
   */
  name?: string;

  /**
   * Granularity of the time value in seconds.
   * Common values: 60 (1 min), 900 (15 min), 1800 (30 min).
   * @default 60
   */
  step?: number;

  /**
   * Size preset, as on Input.
   * @default 'md'
   */
  size?: InputSize;

  /**
   * Marks the input as invalid for styling purposes.
   */
  invalid?: boolean;
}

export type TimeInputProps = TimeInputOwnProps &
  Omit<JSX.IntrinsicElements['input'], keyof TimeInputOwnProps>;
