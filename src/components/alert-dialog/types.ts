import type {JSX} from 'preact';
import type {RequiredChildrenProps, HTMLProps} from '../../types/component-props';

export interface AlertDialogOwnProps extends RequiredChildrenProps {
  /**
   * Optional ID for the dialog. If not provided, one will be auto-generated.
   */
  id?: string;

}

export type AlertDialogProps = AlertDialogOwnProps;

/**
 * Props for AlertDialogContent.
 */
export type AlertDialogContentProps = JSX.IntrinsicElements['dialog'];

/**
 * Props for DialogTrigger and DialogClose inside an AlertDialog.
 */
export type AlertDialogTriggerProps =
  JSX.ElementChildrenAttribute & HTMLProps;
