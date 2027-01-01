import {createSimpleComponent} from '../../lib/create-simple-component';
import type {JSX} from 'preact';
import type {ColorInputOwnProps} from './types';
import '../input/style.css';
import './style.css';

export const ColorInput = createSimpleComponent<'input', ColorInputOwnProps>(
  'color-input',
  'input',
  {type: 'color'} as Partial<JSX.IntrinsicElements['input']>,
);
