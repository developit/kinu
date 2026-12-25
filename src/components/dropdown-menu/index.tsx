import {createContext} from 'preact';
import {useContext} from 'preact/hooks';
import {installMenuShortcuts} from '../../lib/commands';
import {commandChild, MenuCtx, overlayRoot} from '../../lib/overlay';
import {Item} from '../item';
import type {
  DropdownMenuOwnProps,
  DropdownMenuTriggerProps,
  DropdownMenuContentProps,
} from './types';
import './style.css';

const IdCtx = createContext<string | undefined>(undefined);

export const DropdownMenu = /*#__PURE__*/ Object.assign(
  overlayRoot<DropdownMenuOwnProps>(IdCtx, 'dropdown'),
  {Item},
);

export const DropdownMenuTrigger = /*#__PURE__*/ commandChild<DropdownMenuTriggerProps>(IdCtx, 'toggle-popover');

/* The browser hands focus back when the outermost popover closes, but not when
 * one nested inside it does. */
function restoreFocus(e: Event) {
  const menu = e.currentTarget as HTMLElement;
  if ((e as ToggleEvent).newState === 'closed' && menu.contains(document.activeElement)) {
    menu.parentElement!.querySelector<HTMLElement>('[commandfor]')?.focus();
  }
}

/* The outermost menu is the target of `command="close"`, so an item click closes
 * it and any submenus with it (overridable through `command` / `commandFor`). */
export function DropdownMenuContent({
  id,
  children,
  ...props
}: DropdownMenuContentProps) {
  installMenuShortcuts();
  const ctx = useContext(IdCtx);
  const parent = useContext(MenuCtx);
  id = id || ctx;
  return (
    <MenuCtx.Provider value={parent || id}>
      <dialog
        k="dropdown-content"
        id={id}
        command="close"
        commandfor={parent || id}
        popover="auto"
        closedby="any"
        tabindex={-1}
        onBeforeToggle={parent ? restoreFocus : undefined}
        {...props}
      >
        {/* Shown on phones, where a submenu covers the item that opened it. */}
        {parent && props['aria-label'] && (
          <button type="button" k="menu-back" tabindex={-1} command="close" commandfor={id}>
            {props['aria-label']}
          </button>
        )}
        {children}
      </dialog>
    </MenuCtx.Provider>
  );
}

/** @deprecated Use `Item` instead. */
export const DropdownMenuItem = Item;
