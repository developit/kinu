import {createSimpleComponent} from '../../lib/create-simple-component';
import type {IndicatorOwnProps} from './types';
import './style.css';

export const Indicator = /*#__PURE__*/ createSimpleComponent<'span', IndicatorOwnProps>(
  'indicator',
  'span',
);
