import type {JSX} from 'preact';
import type {Ref} from '../../types/component-props';

interface DatePickerBaseProps {
  /**
   * The first day to show, as `YYYY-MM-DD`.
   */
  min: string;

  /**
   * The last day to show, as `YYYY-MM-DD`.
   */
  max: string;

  /**
   * Name used for form submissions. A range submits two values.
   */
  name?: string;

  /**
   * Says which days can't be picked.
   */
  disabled?: (day: string) => boolean;
}

interface SingleProps {
  /**
   * The picked day as `YYYY-MM-DD`. An array picks a range: empty, with its
   * start, or with its start and end.
   */
  value?: string;

  /**
   * Called with the new value, of the same type as `value`.
   */
  onChange?: (value: string) => void;
}

interface RangeProps {
  value: string[];
  onChange: (value: string[]) => void;
}

export type DatePickerOwnProps = DatePickerBaseProps & (SingleProps | RangeProps);

export type DatePickerProps = DatePickerOwnProps &
  Omit<JSX.IntrinsicElements['div'], 'children' | 'ref' | 'onFocusIn' | 'onFocusOut' | keyof DatePickerBaseProps | keyof SingleProps> & {
    ref?: Ref<HTMLDivElement>;
  };
