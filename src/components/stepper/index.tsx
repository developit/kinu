import {createSimpleComponent} from '../../lib/create-simple-component';
import type {StepperOwnProps} from './types';
import './style.css';

export const Stepper = /*#__PURE__*/ createSimpleComponent<'ol', StepperOwnProps>('stepper', 'ol');
