import {createSimpleComponent} from '../../lib/create-simple-component';
import type {StepperOwnProps, StepOwnProps} from './types';
import './style.css';

const Steps = createSimpleComponent<'ol', StepperOwnProps>('steps', 'ol');
const Step = createSimpleComponent<'li', StepOwnProps>('step', 'li');

export const Stepper = Object.assign(Steps, {Step});
