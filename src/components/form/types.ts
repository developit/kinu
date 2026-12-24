import type {JSX} from 'preact';
import type {BaseProps} from '../../types/component-props';

/**
 * An event whose `currentTarget` is the form. Spelled out because Preact 11
 * moved its event handler types out of `JSX`.
 */
export type FormEvent = Omit<Event, 'currentTarget'> & {
  readonly currentTarget: HTMLFormElement;
};

export interface FormOwnProps extends BaseProps {
  /**
   * Called with the submit event when the form passes native validation. When
   * the form is invalid, Form instead prevents submission and focuses the first
   * invalid control — so you never manage validation state yourself.
   */
  onValid?: ((e: FormEvent) => void) | null;
}

export type FormProps = FormOwnProps &
  Omit<JSX.IntrinsicElements['form'], keyof FormOwnProps | 'k' | 'ref'>;
