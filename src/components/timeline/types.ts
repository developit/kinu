import type {JSX} from 'preact';
import type {BaseProps} from '../../types/component-props';

export interface TimelineOwnProps extends BaseProps {}

export type TimelineProps = TimelineOwnProps &
  Omit<JSX.IntrinsicElements['ol'], keyof TimelineOwnProps>;

export interface TimelineEntryOwnProps extends BaseProps {
  /**
   * Shows how far along a step is, as an icon in place of the dot.
   */
  state?: 'next' | 'busy' | 'done' | 'failed' | 'stopped';
}

export type TimelineEntryProps = TimelineEntryOwnProps &
  Omit<JSX.IntrinsicElements['li'], keyof TimelineEntryOwnProps>;
