import type {JSX} from 'preact';
import type {BaseProps} from '../../types/component-props';

/**
 * Star size presets.
 */
export type RatingSize = 'sm' | 'lg';

/**
 * Rating is a native `<input type="range">`, so every native input attribute
 * is its API: `name`, `value` / `defaultValue` (the rating, default 0) and
 * `step`. There are always five stars.
 */
export interface RatingOwnProps extends BaseProps {
  /**
   * Star size.
   */
  size?: RatingSize;

  /**
   * Display only. (HTML has no read-only range: `readOnly` does nothing.)
   */
  disabled?: boolean;
}

export type RatingProps = RatingOwnProps &
  Omit<JSX.IntrinsicElements['input'], keyof RatingOwnProps | 'readOnly' | 'max'>;
