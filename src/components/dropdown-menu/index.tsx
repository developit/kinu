import {createContext} from 'preact';
import {useContext} from 'preact/hooks';
import {installArrowKeys} from '../../lib/arrow-keys';
import {installPopovers} from '../../lib/commands';
import {commandChild, overlayRoot} from '../../lib/overlay';
import type {
  DropdownMenuOwnProps,
  DropdownMenuTriggerProps,
  DropdownMenuContentProps,
} from './types';
import './style.css';

const IdCtx = createContext<string | undefined>(undefined);

export const DropdownMenu = /*#__PURE__*/ overlayRoot<DropdownMenuOwnProps>(IdCtx, 'dropdown', 'span', installPopovers);

export const DropdownMenuTrigger = /*#__PURE__*/ commandChild<DropdownMenuTriggerProps>(IdCtx, 'toggle-popover');

/* With no `commandfor`, `command="close"` targets the menu itself, so an item
 * click closes it and every menu around it (overridable through `command` /
 * `commandFor`). */
export function DropdownMenuContent({
  id,
  children,
  ...props
}: DropdownMenuContentProps) {
  installArrowKeys();
  const ctx = useContext(IdCtx);
  const label = props['aria-label'];
  id = id || ctx;
  return (
    <dialog
      k="dropdown-content"
      id={id}
      command="close"
      popover="auto"
      closedby="any"
      tabindex={-1}
      {...props}
    >
      {/* CSS shows it on phones, where a submenu covers the item that opened it. */}
      {label && (
        <button k="menu-back" type="button" tabindex={-1} command="close" commandfor={id}>
          {label}
        </button>
      )}
      {children}
    </dialog>
  );
}
