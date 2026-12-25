import {createSimpleComponent} from '../../lib/create-simple-component';
import {stopClick} from '../../lib/stop-click';
import type {ChipOwnProps, ChipButtonProps} from './types';
import './style.css';

const ChipBase = createSimpleComponent<'button', ChipOwnProps>('chip', 'button', {type: 'button'});

/* The Chip around it has a click handler of its own. */
const ChipButton = (props: ChipButtonProps) => (
  <span role="button" tabIndex={0} {...(props as object)} k="chip-button" onClick={stopClick(props.onClick)} />
);

type ChipComponent = typeof ChipBase & {
  Button: typeof ChipButton;
};

export const Chip = ChipBase as ChipComponent;
Chip.Button = ChipButton;
