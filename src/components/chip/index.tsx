import {createSimpleComponent} from '../../lib/create-simple-component';
import type {ChipButtonOwnProps, ChipProps} from './types';
import './style.css';

/* A <button> only when it does something, so it can hold a ChipButton: buttons
 * can't nest. */
export const Chip = (props: ChipProps) => {
  const Tag = (props.onClick || props.commandfor || props.commandFor ? 'button' : 'span') as 'button';
  return <Tag type={Tag === 'button' ? 'button' : undefined} {...(props as object)} k="chip" />;
};

export const ChipButton = createSimpleComponent<'button', ChipButtonOwnProps>('chip-button', 'button', {type: 'button'});
