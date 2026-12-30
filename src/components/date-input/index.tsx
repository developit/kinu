import {createSimpleComponent} from '../../lib/create-simple-component';
import type {JSX} from 'preact';
import type {DateInputOwnProps} from './types';
import '../input/style.css';

export const DateInput = createSimpleComponent<'input', DateInputOwnProps>(
  'input',
  'input',
  {type: 'date'} as Partial<JSX.IntrinsicElements['input']>,
);
