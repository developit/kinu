import {createContext, h} from 'preact';
import {useContext} from 'preact/hooks';
import {applyPropsToChildren} from '../../lib/children';
import {forwardRef} from '../../lib/forwardref';
import {commandChild, overlayContent, overlayRoot} from '../../lib/overlay';
import type {
  PopoverProps,
  PopoverTriggerProps,
  PopoverContentProps,
  PopoverCloseProps,
} from './types';
import './style.css';

const IdCtx = createContext<string | undefined>(undefined);
const InterestCtx = createContext<boolean | undefined>(undefined);

const Root = /*#__PURE__*/ overlayRoot<PopoverProps>(IdCtx, 'popover');

/* `interest` makes this a hover card: the trigger gets `interestfor` in place
 * of a click command, so hover, focus or a touch long-press opens the content
 * and losing interest closes it. That content is a `<div popover="hint">`
 * rather than a `<dialog>`, because showing a dialog moves focus into it, so
 * merely pointing at a trigger would take focus away from the page. Without
 * Interest Invokers, style.css reveals it on :hover / :focus-within instead.
 * No JS either way. */
export function Popover(props: PopoverProps) {
  return h(InterestCtx.Provider, {value: props.interest}, h(Root, props));
}

export const PopoverTrigger = /*#__PURE__*/ forwardRef(function PopoverTrigger({
  children,
  ...props
}: PopoverTriggerProps) {
  const id = useContext(IdCtx);
  return applyPropsToChildren(
    children,
    useContext(InterestCtx)
      ? {...props, interestfor: id}
      : {...props, commandfor: id, command: 'toggle-popover'},
  );
});

const Menu = /*#__PURE__*/ overlayContent<PopoverContentProps>(IdCtx, 'popover-content', {
  popover: 'auto',
  tabindex: -1,
});
const Hint = /*#__PURE__*/ overlayContent<PopoverContentProps>(
  IdCtx,
  'popover-content',
  {popover: 'hint'},
  'div',
);

export const PopoverContent = /*#__PURE__*/ forwardRef(function PopoverContent(
  props: PopoverContentProps,
) {
  return h(useContext(InterestCtx) ? Hint : Menu, props);
});

export const PopoverClose = /*#__PURE__*/ commandChild<PopoverCloseProps>(IdCtx, 'close');
