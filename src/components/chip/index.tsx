import {createSimpleComponent} from '../../lib/create-simple-component';
import type {ChipOwnProps, ChipButtonOwnProps} from './types';
import './style.css';

/* A <button> only when it does something, so it can hold a Chip.Button: buttons
 * can't nest. */
const acts = (props: any) => props.onClick || props.commandfor || props.commandFor;

const ChipBase = createSimpleComponent<'button' | 'span', ChipOwnProps>(
  'chip',
  (props) => (acts(props) ? 'button' : 'span'),
  {
    get type() {
      return acts(this) ? 'button' : undefined;
    },
  },
);

const ChipButton = createSimpleComponent<'button', ChipButtonOwnProps>(
  'chip-button',
  'button',
  {type: 'button'},
);

type ChipComponent = typeof ChipBase & {
  Button: typeof ChipButton;
};

export const Chip = ChipBase as ChipComponent;
Chip.Button = ChipButton;
