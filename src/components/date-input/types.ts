import type {JSX} from 'preact';
import type {InputSize} from '../input/types';

export interface DateInputOwnProps {
  /**
   * Current date value.
   */
  value?: JSX.IntrinsicElements['input']['value'];

  /**
   * Change handler for date input.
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
   * Size preset, as on Input.
   * @default 'md'
   */
  size?: InputSize;

  /**
   * Marks the input as invalid for styling purposes.
   */
  invalid?: boolean;
}

export type DateInputProps = DateInputOwnProps &
  Omit<JSX.IntrinsicElements['input'], keyof DateInputOwnProps>;
