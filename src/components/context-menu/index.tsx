import {type JSX, createContext} from 'preact';
import {useContext} from 'preact/hooks';
import {installArrowKeys} from '../../lib/arrow-keys';
import {applyPropsToChildren} from '../../lib/children';
import {installPopovers, placeAt} from '../../lib/commands';
import {overlayContent, overlayRoot} from '../../lib/overlay';
import type {
  ContextMenuOwnProps,
  ContextMenuTriggerOwnProps,
  ContextMenuContentProps,
} from './types';
import './style.css';

const IdCtx = createContext<string | undefined>(undefined);

function handleContextMenu(e: MouseEvent) {
  e.preventDefault();
  const target = document.getElementById(
    (e.currentTarget as Element).getAttribute('commandfor')!,
  ) as HTMLDialogElement | null;
  if (!target) return;
  // The pointer is a box with no size. Opposite-edge offsets for the
  // @position-try flips are derived in CSS.
  placeAt(target, new DOMRect(e.clientX, e.clientY));
  installArrowKeys();
  target.showModal();
}

export function ContextMenuTrigger({
  children,
}: ContextMenuTriggerOwnProps & JSX.ElementChildrenAttribute) {
  const id = useContext(IdCtx);
  return applyPropsToChildren(children, {
    commandfor: id,
    onContextMenu: handleContextMenu,
  });
}

export const ContextMenu = /*#__PURE__*/ overlayRoot<ContextMenuOwnProps>(IdCtx, undefined, undefined, installPopovers);

export const ContextMenuContent = /*#__PURE__*/ overlayContent<ContextMenuContentProps>(IdCtx, 'context-menu', {
  command: 'close',
  /* No native light dismiss: `contextmenu` fires while the button is still down,
   * so the browser would read the release as a click outside and close the menu
   * it just opened. The click fallback in lib/commands doesn't see that release. */
  closedby: null,
  onContextMenuCapture(e: MouseEvent) {
    e.preventDefault();
    (e.currentTarget as HTMLDialogElement).close();
  },
});
