import {h} from 'preact';
import {Dialog, DialogContent} from '../dialog';
import type {DialogContentProps} from '../dialog/types';
import type {AlertDialogProps} from './types';

export const AlertDialog = (props: AlertDialogProps) => Dialog(props);

/* Alerts demand an explicit choice: closedby="closerequest" disables outside
 * -click light dismiss (natively where supported, and the JS fallback honors
 * the same attribute) while keeping Escape as a close request. */
export const AlertDialogContent = (props: DialogContentProps) =>
  h(DialogContent, {closedby: 'closerequest', ...props});
