import type {JSX} from 'preact';
import type {BaseProps, Ref} from '../../types/component-props';

export interface SplitOwnProps extends BaseProps {}

export type SplitProps = SplitOwnProps & Omit<JSX.IntrinsicElements['div'], keyof SplitOwnProps>;

export interface SplitHandleOwnProps {
  /**
   * Where the divider starts, and where a double-click returns it: 0 is the
   * first pane at its smallest, 100 the second.
   * @default 50
   */
  defaultValue?: number | string;

  /**
   * Position from 0 to 100, for controlled usage.
   */
  value?: JSX.IntrinsicElements['input']['value'];

  /**
   * Called as the divider moves.
   */
  onInput?: JSX.IntrinsicElements['input']['onInput'];

  /**
   * Called when a move ends. Save the position here.
   */
  onChange?: JSX.IntrinsicElements['input']['onChange'];
}

export type SplitHandleProps = SplitHandleOwnProps &
  Omit<JSX.IntrinsicElements['input'], keyof SplitHandleOwnProps | 'ref'> & {
    ref?: Ref<HTMLInputElement>;
  };
