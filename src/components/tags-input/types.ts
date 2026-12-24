import type {JSX} from 'preact';
import type {BaseProps} from '../../types/component-props';

export interface TagsInputOwnProps extends BaseProps {
  /**
   * Show the invalid (destructive) border. Also shown while the text control
   * inside is `:user-invalid`.
   */
  invalid?: boolean | null;
}

export type TagsInputProps = TagsInputOwnProps &
  Omit<JSX.IntrinsicElements['fieldset'], keyof TagsInputOwnProps | 'k' | 'ref'>;

export interface TagsInputTagOwnProps extends BaseProps {
  /**
   * Form field name; give every tag the same one and read them with
   * `formData.getAll(name)`.
   */
  name?: string;

  /**
   * The tag's text, also its submitted value.
   */
  value: string;
}
