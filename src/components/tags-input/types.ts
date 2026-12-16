import type {JSX} from 'preact';
import type {BaseProps} from '../../types/component-props';

export interface TagsInputOwnProps extends BaseProps {
  /**
   * Show the invalid (destructive) border.
   */
  invalid?: boolean | null;
}

export type TagsInputProps = TagsInputOwnProps &
  Omit<JSX.IntrinsicElements['div'], keyof TagsInputOwnProps | 'k' | 'ref'>;
