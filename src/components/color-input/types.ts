import type {JSX} from 'preact';
import type {InputSize} from '../input/types';

export interface ColorInputOwnProps {
  /**
   * Current color value as a hex string (e.g. "#ff0000").
   */
  value?: JSX.IntrinsicElements['input']['value'];

  /**
   * Change handler for the color input.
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

export type ColorInputProps = ColorInputOwnProps &
  Omit<JSX.IntrinsicElements['input'], keyof ColorInputOwnProps>;
