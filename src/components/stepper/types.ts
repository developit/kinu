import type {BaseProps, SimpleComponentProps} from '../../types/component-props';

export interface StepperOwnProps extends BaseProps {
  /**
   * Every step is done, so none is current.
   */
  complete?: boolean | null;
}

export type StepperProps = SimpleComponentProps<'ol', StepperOwnProps>;
