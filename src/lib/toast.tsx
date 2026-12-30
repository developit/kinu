import {useEffect, useState} from 'preact/hooks';
import type {ToastId, ToastInternal, ToastApi} from '../components/toast/types';
import './toast.css';

const EVENT_NAME = 'kinu-toast-show';
let nextId = Date.now();

/** The animation that times a toast. Its entrance, if still running, sorts first. */
const timer = (id: ToastId) => document.querySelector(`[data-toast="${id}"]`)?.getAnimations().at(-1);

export const toast: ToastApi = {
  show(content, opts) {
    const detail = {id: nextId++, ...opts, content};
    dispatchEvent(new CustomEvent(EVENT_NAME, {detail}));
    return detail.id;
  },
  hide(id) {
    const exit = timer(id);
    if (!exit) return;
    exit.currentTime = exit.effect!.getTiming().delay!;
    exit.play(); // even while hovered
  },
};

/* The container is a manual popover so toasts join the top layer and render
 * above open modal dialogs/sheets/drawers (z-index can't beat the top layer).
 * The top layer stacks in insertion order, so being last in is being on top:
 * join once on mount, and rejoin only when something else opens after us.
 * Hiding and showing in one task leaves running animations alone, because no
 * style is computed in between.
 *
 * A module-level ref callback, so it runs once per mount rather than per
 * render; what it returns is its cleanup. */
function topLayer(el: HTMLDivElement | null) {
  if (!el?.showPopover) return;
  const promote = (e?: Event) => {
    if (e && (e.target === el || (e as ToggleEvent).newState !== 'open')) return;
    if (el.matches(':popover-open')) el.hidePopover();
    el.showPopover();
  };
  promote();
  // capture: toggle events don't bubble
  addEventListener('toggle', promote, true);
  return () => removeEventListener('toggle', promote, true);
}

/* CSS runs a toast's whole life: @starting-style brings it in, and an animation
 * delayed by `duration` takes it out and then removes it here. */
export function ToastContainer() {
  const [toasts, setToasts] = useState<ToastInternal[]>([]);

  useEffect(() => {
    const handler = (e: Event) => {
      const item = (e as CustomEvent<ToastInternal>).detail;
      const exit = timer(item.id);
      if (exit) exit.currentTime = 0;
      setToasts((t) =>
        t.some((i) => i.id === item.id) ? t.map((i) => (i.id === item.id ? item : i)) : t.slice(-3).concat(item),
      );
    };
    addEventListener(EVENT_NAME, handler);
    return () => removeEventListener(EVENT_NAME, handler);
  }, []);

  return (
    <div k="toast-container" role="log" popover="manual" ref={topLayer}>
      {toasts.map((t) => (
        <div
          key={t.id}
          k="toast"
          data-toast={t.id}
          style={{animationDelay: `${Math.min(t.duration || 3000, 1e9)}ms`}}
          onAnimationEnd={(e) => {
            // Not an animation inside the toast's own content.
            if (e.target === e.currentTarget) setToasts((all) => all.filter((i) => i !== t));
          }}
        >
          {t.title && <h6 k="toast-title">{t.title}</h6>}
          <div k="toast-content">{t.content}</div>
          <div k="toast-icon">{t.icon}</div>
          {t.action && <div k="toast-action">{t.action}</div>}
        </div>
      ))}
    </div>
  );
}
