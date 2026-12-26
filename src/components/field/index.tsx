import {createSimpleComponent} from '../../lib/create-simple-component';
import type {
  FieldOwnProps,
  FieldDescriptionOwnProps,
  FieldErrorOwnProps,
} from './types';
import './style.css';

export const Field = createSimpleComponent<'div', FieldOwnProps>('field', 'div');

export const FieldDescription = createSimpleComponent<'div', FieldDescriptionOwnProps>(
  'field-description',
  'div',
);

export const FieldError = createSimpleComponent<'div', FieldErrorOwnProps>(
  'field-error',
  'div',
  {role: 'alert'},
);
