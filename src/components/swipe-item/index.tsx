import {once} from '../../lib/commands';
import {createSimpleComponent} from '../../lib/create-simple-component';
import type {SwipeActionOwnProps, SwipeItemOwnProps} from './types';
import './style.css';

/* The swipe is native scrolling, and snapping puts the row back. All that's left
 * is to press an action that's more than half in view when the finger lifts,
 * unless the keyboard put it there. */
const installSwipeItems = /*#__PURE__*/ once(() =>
  addEventListener('touchend', (e) => {
    const row = (e.target as Element).closest('[k="swipe-item"]');
    if (!row) return;
    const {left, right} = row.getBoundingClientRect();
    for (const action of row.querySelectorAll<HTMLElement>('[k="swipe-action"]')) {
      const box = action.getBoundingClientRect();
      const middle = box.left + box.width / 2;
      if (middle > left && middle < right && action !== document.activeElement) action.click();
    }
  }),
);

export const SwipeItem = createSimpleComponent<'div', SwipeItemOwnProps>('swipe-item', 'div', {}, installSwipeItems);

export const SwipeAction = createSimpleComponent<'button', SwipeActionOwnProps>('swipe-action', 'button', {
  type: 'button',
});
