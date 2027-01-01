import {createSimpleComponent} from '../../lib/create-simple-component';
import type {JSX} from 'preact';
import type {TimeInputOwnProps} from './types';
import '../input/style.css';

export const TimeInput = createSimpleComponent<'input', TimeInputOwnProps>(
  'time-input',
  'input',
  {type: 'time'} as Partial<JSX.IntrinsicElements['input']>,
);
