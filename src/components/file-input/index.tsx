import {createSimpleComponent} from '../../lib/create-simple-component';
import type {JSX} from 'preact';
import type {FileInputOwnProps} from './types';
import '../input/style.css';
import './style.css';

export const FileInput = createSimpleComponent<'input', FileInputOwnProps>(
  'file-input',
  'input',
  {type: 'file'} as Partial<JSX.IntrinsicElements['input']>,
);
