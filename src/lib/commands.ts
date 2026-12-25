let commandsInstalled: boolean;

export function installCommands() {
  if (commandsInstalled) return;
  if (typeof document === 'undefined') return;
  commandsInstalled = true;
  if ('commandFor' in HTMLButtonElement.prototype) return;
  addEventListener('click', commandClickHandler);
}

function elementTarget(node: EventTarget) {
  return 'closest' in node
    ? (node as Element)
    : ((node as Node).parentNode as Element);
}

function commandClickHandler(e: MouseEvent) {
  const el = elementTarget(e.target!);
  const trigger = el.closest<Element>('[command]');
  if (!trigger || e.defaultPrevented) return;

  const commandFor = trigger.getAttribute('commandfor');
  const target = commandFor ? document.getElementById(commandFor) : el;
  if (!target) return;
  e.preventDefault();

  const command = trigger.getAttribute('command') || 'toggle-popover';
  if (command[0] === '-') {
    const event = Object.defineProperties(
      new Event('command', {bubbles: true, cancelable: true}),
      {
        source: {value: trigger},
        command: {value: command},
      },
    );
    target.dispatchEvent(event);
    return;
  }

  const method = command.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
  if (method === 'show') {
    const event = Object.assign(
      new Event('beforetoggle', {cancelable: true, bubbles: true}),
      {newState: 'open'},
    );
    if (!target.dispatchEvent(event)) return;
  }
  (target as any)[method]?.();
}

let adaptiveInstalled: boolean;
export function installAdaptiveCommands() {
  if (adaptiveInstalled) return;
  if (typeof document === 'undefined') return;
  adaptiveInstalled = true;
  let allowToggle: boolean;
  addEventListener('beforetoggle', (e: Event) => {
    const te = e as ToggleEvent;
    if (allowToggle || te.newState !== 'open') return;
    const el = e.target as HTMLDialogElement;
    if (!getComputedStyle(el).getPropertyValue('--modal')) return;
    e.preventDefault();
    allowToggle = true;
    el.showModal();
    allowToggle = false;
  });
}

let dialogsDropdownsInstalled: boolean;
export function installDialogsDropdowns() {
  if (dialogsDropdownsInstalled) return;
  if (typeof document === 'undefined') return;
  dialogsDropdownsInstalled = true;
  addEventListener('click', dialogsDropdownsClickHandler, true);
}

function dialogsDropdownsClickHandler(e: MouseEvent) {
  const target = e.target as Element;

  // close on backdrop click
  if (target.localName === 'dialog' && target.getAttribute('k')) {
    const dialog = target as HTMLDialogElement;

    // Swipe overlays span the whole viewport, so backdrop clicks land on the
    // dialog itself. The rail occupies one full viewport-length of scroll; a
    // click whose scroll-relative coordinate falls within it is a dismiss tap.
    const swipe = getComputedStyle(dialog).getPropertyValue('--swipe').trim();
    if (swipe) {
      const inRail =
        swipe === 'x' ? dialog.scrollLeft + e.clientX < dialog.clientWidth
        : swipe === '-x' ? dialog.scrollLeft + e.clientX >= dialog.scrollWidth - dialog.clientWidth
        : dialog.scrollTop + e.clientY < dialog.clientHeight;
      if (inRail) {
        dialog.close();
        e.preventDefault();
      }
      return;
    }

    const {clientX, clientY} = e;
    const {left, right, top, bottom} = dialog.getBoundingClientRect();
    if (
      clientX < left ||
      clientX > right ||
      clientY < top ||
      clientY > bottom
    ) {
      dialog.close();
      e.preventDefault();
      return;
    }
  }

  // close other dropdowns
  for (const el of Array.from(
    document.querySelectorAll<HTMLDialogElement>(
      '[k="dropdown-content"],[k="popover-content"]',
    ),
  )) {
    if (!el.contains(target)) {
      el.close();
    }
  }
}

let menuShortcutsInstalled: boolean;
export function installMenuShortcuts() {
  if (menuShortcutsInstalled) return;
  if (typeof document === 'undefined') return;
  menuShortcutsInstalled = true;
  addEventListener('keydown', handleMenuShortcutsKeydown);
}

function handleMenuShortcutsKeydown(e: KeyboardEvent) {
  const el = elementTarget(e.target!);
  // Inside a menu or list, items take real focus; from outside (a combobox or
  // listbox input) the open list's [selected] item is a pseudo-focus.
  let container = el.closest('dialog[k],[k="list"]');
  const useFocus = !!container;
  container ||=
    (el.parentNode || el).querySelector('dialog[k][open]') || el.closest('[k="listbox"]');
  if (!container) return;
  // Only the items that can be reached: not disabled, not filtered out.
  const items = Array.from(
    container.querySelectorAll<HTMLElement>('[k="item"]:not([disabled])'),
  ).filter((item) => item.style.display !== 'none');
  const index = items.findIndex((item) =>
    useFocus ? item === document.activeElement : item.hasAttribute('selected'),
  );
  if (e.key === 'Enter') {
    // Pseudo-focus has to emulate a button's Enter key. A Listbox input in a
    // Dialog (a command palette) runs the first match.
    const item = useFocus ? el.matches('[k="listbox-input"]') && items[0] : items[index];
    if (item || !useFocus) e.preventDefault();
    if (item) item.click();
    return;
  }
  const dir = e.key === 'ArrowDown' ? 1 : e.key === 'ArrowUp' ? -1 : 0;
  if (!dir) return;
  e.preventDefault();
  const next = items[index < 0 && dir < 0 ? items.length - 1 : index + dir];
  if (!next) return;
  if (useFocus) next.focus();
  else {
    container.querySelector('[k="item"][selected]')?.toggleAttribute('selected', false);
    next.toggleAttribute('selected', true);
  }
}

// Swipe-to-dismiss for overlay panels.
//
// CSS opts a dialog in by setting --swipe to a value encoding the axis and
// direction: "y" (drawer, dismiss at scrollTop 0), "x" (sheet, dismiss at
// scrollLeft 0), or "-x" (sidebar, dismiss at scrollLeft max). The JS here
// is the whole control plane: jump the scroller to its open position on open,
// close the dialog once a dismiss-fling settles. The gesture, momentum and
// snap-back are all the browser's.
const SWIPE = '[k="drawer-content"],[k="popover-content"],[k="dropdown-content"],[k="context-menu"],[k="sheet-content"],[k="sidebar"]';

let swipeInstalled: boolean;
export function installSwipe() {
  if (swipeInstalled) return;
  if (typeof document === 'undefined') return;
  swipeInstalled = true;
  addEventListener('beforetoggle', swipeToggle as EventListener, true);
  addEventListener('scrollend', swipeSettle, true);
  // Safari only shipped scrollend in 26.2, so older WebKit would never dismiss.
  // Plain scroll is a sound substitute *here* because every dismiss position is
  // a scroll boundary (offset 0, or max) and scroll-snap-stop leaves only one
  // other resting position — the panel can't pass through the boundary en route
  // to somewhere else, so arriving there is already proof of a dismiss. The
  // difference is that a slow drag held at the boundary closes on arrival
  // rather than on release, which is why this stays off where scrollend exists.
  if (!('onscrollend' in document)) addEventListener('scroll', swipeSettle, true);
}

function swipeAxis(target: EventTarget | null) {
  const el = target as Element | null;
  if (!el?.matches?.(SWIPE)) return null;
  const v = getComputedStyle(el).getPropertyValue('--swipe').trim();
  return v ? {el: el as HTMLDialogElement, axis: v} : null;
}

function swipeToggle(e: ToggleEvent) {
  if (e.newState !== 'open') return;
  const s = swipeAxis(e.target);
  if (!s) return;
  s.el.style.transitionDuration = '';
  requestAnimationFrame(() => {
    const {el, axis} = s;
    if (axis === '-x') el.scrollLeft = 0;
    else if (axis === 'x') el.scrollLeft = el.scrollWidth - el.clientWidth;
    else el.scrollTop = el.scrollHeight - el.clientHeight;
  });
}

// Boundaries are compared with tolerance, not equality: Apple platforms keep
// firing scroll events through a rubber-band overscroll with offsets that go
// negative (or past max), and fractional device pixel ratios mean the resting
// offset isn't reliably a whole number either.
function swipeSettle(e: Event) {
  const s = swipeAxis(e.target);
  if (!s?.el.open) return;
  const {el, axis} = s;
  const dismissed =
    axis === '-x' ? el.scrollLeft >= el.scrollWidth - el.clientWidth - 1
    : axis === 'x' ? el.scrollLeft <= 0
    : el.scrollTop <= 0;
  if (dismissed) {
    el.style.transitionDuration = '0s';
    el.close();
  }
}
