import {createSimpleComponent} from '../../lib/create-simple-component';
import type {
  FieldOwnProps,
  FieldDescriptionOwnProps,
  FieldErrorOwnProps,
} from './types';
import './style.css';

export const Field = createSimpleComponent<'div', FieldOwnProps>('field', 'div', {
  // By reference, so neither element needs an id. Your own `aria-describedby` wins.
  onFocusCapture({target, currentTarget}) {
    const control = target as HTMLElement;
    if (!control.ariaDescribedByElements?.length) {
      control.ariaDescribedByElements = [...currentTarget.querySelectorAll('[k="field-description"]')];
    }
  },
});

export const FieldDescription = createSimpleComponent<'div', FieldDescriptionOwnProps>(
  'field-description',
  'div',
);

export const FieldError = createSimpleComponent<'div', FieldErrorOwnProps>(
  'field-error',
  'div',
  {role: 'alert'},
);
