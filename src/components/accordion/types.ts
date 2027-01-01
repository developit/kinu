import type {JSX} from 'preact';
import type {BaseProps} from '../../types/component-props';

export interface AccordionOwnProps extends BaseProps {
  /**
   * Controls the open state of the details element.
   */
  open?: boolean;

  /**
   * A single quiet line, for the steps of a job. While `busy` and closed, the
   * latest of them stay in view. Put them in one element, such as a `Timeline`.
   */
  peek?: boolean;

  /**
   * With `peek`, whether the job is still running.
   */
  busy?: boolean;
}

export type AccordionProps = AccordionOwnProps &
  Omit<JSX.IntrinsicElements['details'], keyof AccordionOwnProps>;
