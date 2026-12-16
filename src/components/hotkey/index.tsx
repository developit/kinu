import {installCommands} from '../../lib/commands';
import {createSimpleComponent} from '../../lib/create-simple-component';
import {installHotkeys} from '../../lib/hotkeys';
import type {HotkeyOwnProps} from './types';
import './style.css';

// A hidden command button carrying its chord in `keys`. The global hotkey
// listener clicks it on match, which fires its command via the bus.
export const Hotkey = createSimpleComponent<'button', HotkeyOwnProps>(
  'hotkey',
  'button',
  {type: 'button', hidden: true, tabIndex: -1, 'aria-hidden': 'true'},
  () => {
    installCommands();
    installHotkeys();
  },
);
