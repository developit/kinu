import {createButtonOrLink} from '../../lib/create-simple-component';
import type {ButtonOwnProps} from './types';
import './style.css';

export const Button = createButtonOrLink<ButtonOwnProps>('button');
