import {createSimpleComponent} from '../../lib/create-simple-component';
import type {StepperOwnProps, StepOwnProps} from './types';
import './style.css';

const Steps = /*#__PURE__*/ createSimpleComponent<'ol', StepperOwnProps>('steps', 'ol');
const Step = /*#__PURE__*/ createSimpleComponent<'li', StepOwnProps>('step', 'li');

export const Stepper = /*#__PURE__*/ Object.assign(Steps, {Step});
