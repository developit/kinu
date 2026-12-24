import type {BaseProps, SimpleComponentProps} from '../../types/component-props';

export interface PasswordInputOwnProps extends BaseProps {
  /**
   * Start with the password revealed (type="text").
   */
  defaultRevealed?: boolean | null;
}

export type PasswordInputProps = SimpleComponentProps<'input', PasswordInputOwnProps>;

export interface PasswordFieldOwnProps extends BaseProps {}
export interface PasswordToggleOwnProps extends BaseProps {}
