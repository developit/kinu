import type {JSX} from 'preact';
import type {BaseProps} from '../../types/component-props';

export interface TextareaOwnProps extends BaseProps {
  /**
   * Number of visible text rows.
   */
  rows?: number;

  /**
   * Grow with the content, where `field-sizing` is supported.
   */
  autosize?: boolean;

  /**
   * Placeholder text for the textarea.
   */
  placeholder?: string;

  /**
   * Textarea value.
   */
  value?: JSX.IntrinsicElements['textarea']['value'];

  /**
   * Change handler for controlled textareas.
   */
  onInput?: JSX.IntrinsicElements['textarea']['onInput'];

  /**
   * Disables interactions and applies disabled styling.
   */
  disabled?: boolean;
}

export type TextareaProps = TextareaOwnProps &
  Omit<JSX.IntrinsicElements['textarea'], keyof TextareaOwnProps>;
