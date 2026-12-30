import type {JSX} from 'preact';
import type {BaseProps} from '../../types/component-props';

export interface SwipeItemOwnProps extends BaseProps {}

export type SwipeItemProps = SwipeItemOwnProps & Omit<JSX.IntrinsicElements['div'], keyof SwipeItemOwnProps>;

export interface SwipeActionOwnProps extends BaseProps {
  /**
   * Called when the row is swiped to this action, or it's pressed.
   */
  onClick?: JSX.IntrinsicElements['button']['onClick'];
}

export type SwipeActionProps = SwipeActionOwnProps &
  Omit<JSX.IntrinsicElements['button'], keyof SwipeActionOwnProps>;
