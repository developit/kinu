import {createSimpleComponent} from '../../lib/create-simple-component';
import type {RatingOwnProps} from './types';
import './style.css';

// A styled native <input type="range">, so the platform owns the value, the
// keyboard and form submission. The stars and their fill are all CSS.
export const Rating = /*#__PURE__*/ createSimpleComponent<'input', RatingOwnProps>('rating', 'input', {
  type: 'range',
  max: 5,
  // A range without a value starts at its midpoint.
  defaultValue: 0,
});
