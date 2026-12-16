import type {JSX} from 'preact';
import type {BaseProps} from '../../types/component-props';

export interface TagsInputOwnProps extends BaseProps {
  /**
   * Show the invalid (destructive) border.
   */
  invalid?: boolean | null;

  /**
   * Shown while the box has no tags and no typed text.
   */
  placeholder?: string;
}

export type TagsInputProps = TagsInputOwnProps &
  Omit<JSX.IntrinsicElements['div'], keyof TagsInputOwnProps | 'k' | 'ref'>;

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
