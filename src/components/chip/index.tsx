import {createSimpleComponent} from '../../lib/create-simple-component';
import type {ChipButtonOwnProps, ChipProps} from './types';
import './style.css';

/* A <button> only when it does something, so it can hold a Chip.Button: buttons
 * can't nest. */
const ChipBase = (props: ChipProps) => {
  const Tag = (props.onClick || props.commandfor || props.commandFor ? 'button' : 'span') as 'button';
  return <Tag type={Tag === 'button' ? 'button' : undefined} {...(props as object)} k="chip" />;
};

const ChipButton = createSimpleComponent<'button', ChipButtonOwnProps>('chip-button', 'button', {type: 'button'});

type ChipComponent = typeof ChipBase & {
  Button: typeof ChipButton;
};

export const Chip = ChipBase as ChipComponent;
Chip.Button = ChipButton;
