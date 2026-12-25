import type {JSX} from 'preact';
import type {BaseProps} from '../../types/component-props';

export interface ScrollAreaOwnProps extends BaseProps {
  /**
   * Start at the bottom and stay there as content grows, until the user scrolls
   * up. For chats and logs. Wrap the content in a single element.
   */
  stick?: boolean | null;
}

export type ScrollAreaProps = ScrollAreaOwnProps &
  Omit<JSX.IntrinsicElements['div'], keyof ScrollAreaOwnProps>;
