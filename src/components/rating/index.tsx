import {createSimpleComponent} from '../../lib/create-simple-component';
import type {RatingOwnProps} from './types';
import './style.css';

// A star rating is a styled native <input type="range"> — one form-associated,
// keyboard-accessible element with ZERO JavaScript. Native attributes are the
// API: `max` is the star count, `value`/`defaultValue` the rating, `readOnly`
// a display-only rating. The fill follows the live value entirely in CSS.
export const Rating = createSimpleComponent<'input', RatingOwnProps>(
  'rating',
  'input',
  {type: 'range', min: '0', max: '5', step: '1', defaultValue: '0', 'aria-label': 'Rating'},
);
