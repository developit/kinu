declare global {
  interface Element {
    // Not in TypeScript's DOM library yet.
    ariaActiveDescendantElement?: Element | null;
    ariaControlsElements?: Element[] | null;
    // Reads as an array, and takes any iterable.
    get ariaDescribedByElements(): Element[] | null | undefined;
    set ariaDescribedByElements(elements: Iterable<Element> | null);
  }
}

/** Wraps an installer so it runs once, on the client only. */
export function once(install: () => void) {
  let done: boolean;
  return () => {
    if (!done && typeof document !== 'undefined') {
      done = true;
      install();
    }
  };
}

/**
 * The document listeners every overlay needs. Families that swipe or convert to
 * a drawer install one of the two below instead, which include these, so a
 * plain Dialog doesn't ship code for either.
 *
 * The command polyfill is intentionally installed even where native Invoker
 * Commands exist: kinu supports command sources beyond <button> (e.g. a menu
 * closing itself on item click), and the preventDefault() in the handler
 * suppresses native double-invocation for button triggers.
 */
export const installOverlays = /*#__PURE__*/ once(() => {
  addEventListener('click', commandClickHandler);
  addEventListener('click', backdropClickHandler, true);
});

/** For panels: `installOverlays` plus swipe-to-dismiss. */
export const installSwipe = /*#__PURE__*/ once(() => {
  installOverlays();
  addEventListener('click', railClickHandler, true);
  // Capture phase: native popover/dialog beforetoggle events don't bubble,
  // but capture still visits the target from the window.
  addEventListener('beforetoggle', swipeToggle as EventListener, true);
  addEventListener('scrollend', swipeSettle, true);
  // Safari only shipped scrollend in 26.2, so older WebKit would never dismiss.
  // Plain scroll is a sound substitute *here* because every dismiss position is
  // a scroll boundary (offset 0, or max) and scroll-snap-stop stops the panel
  // at every resting position in between — it can't pass through the boundary
  // en route to somewhere else, so arriving there is already proof of a
  // dismiss. That holds however many detents sit in between. The difference is
  // that a slow drag held at the boundary closes on arrival rather than on
  // release, which is why this stays off where scrollend exists.
  if (!('onscrollend' in document)) addEventListener('scroll', swipeSettle, true);
});

/** For popovers and menus: `installSwipe` plus `mobile="drawer"` and submenu focus. */
export const installPopovers = /*#__PURE__*/ once(() => {
  addEventListener('beforetoggle', adaptiveToggle, true);
  installSwipe();
});

/**
 * Hands CSS the box of the element an overlay opens from. Menus on phones read
 * it (dropdown-menu/style.css), as do engines without anchor positioning
 * (popover/style.css), so nothing here has to ask which kind this is.
 */
export function placeAt(el: HTMLElement, box: DOMRect) {
  for (const side of ['left', 'bottom', 'width', 'height'] as const) {
    el.style.setProperty(`--k-${side}`, `${box[side]}px`);
  }
}

function commandClickHandler(e: MouseEvent) {
  const el = e.target as Element;
  const trigger = el.closest<Element>('[command]');
  // A menu carries `command` for its items; its own padding isn't one.
  if (!trigger || e.defaultPrevented || (el === trigger && el.matches('dialog'))) return;

  const commandFor = trigger.getAttribute('commandfor');
  let target = commandFor ? document.getElementById(commandFor) : trigger;
  if (!target) return;
  e.preventDefault();

  const command = trigger.getAttribute('command') || 'toggle-popover';
  if (command[0] === '-') {
    target.dispatchEvent(
      Object.assign(new Event('command', {bubbles: true, cancelable: true}), {source: trigger, command}),
    );
    return;
  }

  let method = command.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
  if (method === 'close') {
    // Picking an item closes the menus around its own too.
    let parent: Element | null | undefined;
    while (trigger.matches('dialog') && (parent = target.parentElement?.closest('dialog[command]'))) target = parent;
    // A dialog open as a popover isn't `open`, and closing one that is leaves
    // the submenus in it open.
    if ((target as HTMLElement).popover && !(target as HTMLDialogElement).open) method = 'hidePopover';
    else target.querySelector<HTMLElement>(':popover-open')?.hidePopover();
  }
  const opening = /Popover/.test(method) && !target.matches(':popover-open');
  // Only on the way in, or closing from a button inside would move it.
  if (opening) {
    placeAt(target as HTMLElement, trigger.getBoundingClientRect());
  }
  (target as any)[method]?.();
  // showPopover leaves focus on the invoker; mirror dialog.show()'s focus
  // behavior so menu keyboard navigation lands inside the overlay.
  if (
    opening &&
    target.matches(':popover-open') &&
    !target.contains(document.activeElement)
  ) {
    (target.querySelector<HTMLElement>('[autofocus]') || (target as HTMLElement)).focus();
  }
}

let allowToggle: boolean;
/* Returns focus from a submenu, and opens a popover modally instead when CSS says so (--modal), e.g. a
 * mobile="drawer" sheet. */
function adaptiveToggle(e: Event) {
  const el = e.target as HTMLDialogElement;
  if ((e as ToggleEvent).newState !== 'open') {
    // The browser hands focus back when the outermost popover closes, but not
    // when one nested inside it does.
    if (el.contains(document.activeElement)) {
      menuTrigger(el)?.focus();
    }
    return;
  }
  if (allowToggle) return;
  if (!cssVar(el, '--modal')) return;
  e.preventDefault();
  allowToggle = true;
  el.showModal();
  allowToggle = false;
}

/* Closes on backdrop click, for engines without native `closedby` (elsewhere
 * the dialog is already closed) and for ContextMenu. */
function backdropClickHandler(e: MouseEvent) {
  const dialog = e.target as HTMLDialogElement;
  if (!dialog.matches('dialog[k]') || (dialog.getAttribute('closedby') || 'any') !== 'any') return;
  const r = dialog.getBoundingClientRect();
  if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) {
    dialog.close();
    e.preventDefault();
  }
}

/* Swipe overlays span the whole viewport, so backdrop clicks land on the dialog
 * itself. The rail occupies one full viewport-length of scroll; a click whose
 * scroll-relative coordinate falls within it is a dismiss tap. */
function railClickHandler(e: MouseEvent) {
  const el = e.target as HTMLDialogElement;
  const axis = swipeAxis(el);
  if (!axis) return;
  if (
    axis === 'x' ? el.scrollLeft + e.clientX < el.clientWidth
    : axis === '-x' ? el.scrollLeft + e.clientX >= el.scrollWidth - el.clientWidth
    : el.scrollTop + e.clientY < el.clientHeight
  ) {
    el.close();
    e.preventDefault();
  }
}

export const installMenuShortcuts = /*#__PURE__*/ once(() =>
  addEventListener('keydown', handleMenuShortcutsKeydown),
);

/** What opens the dropdown menu an element belongs to: for a submenu, an item. */
const menuTrigger = (el: Element) =>
  el.closest('[k="dropdown"]')?.querySelector<HTMLElement>('[commandfor]');

/** The items a menu or list can reach: not a submenu's, disabled or filtered out. */
const menuItems = (menu: Element) =>
  [...menu.querySelectorAll<HTMLElement>('[k="item"]:not([disabled])')].filter(
    (item) => item.closest('dialog[k]') === menu.closest('dialog[k]') && item.style.display !== 'none',
  );

function handleMenuShortcutsKeydown(e: KeyboardEvent) {
  const el = e.target as Element;
  // A menu or list's items take real focus. A combobox or listbox keeps it in
  // the input, and its [selected] item is a pseudo-focus.
  const box = el.closest('[k="combobox"],[k="listbox"]');
  const useFocus = !box;
  const container = box
    ? box.querySelector<HTMLElement>(':popover-open,[k="listbox-list"]')
    : el.closest<HTMLElement>('dialog[k],[k="list"]');
  if (!container) return;
  // A combobox's list is a manual popover, which Escape doesn't close by itself.
  // Claim the key, so a dialog around it stays open.
  if (e.key === 'Escape' && box && container.popover) {
    e.preventDefault();
    container.hidePopover();
  }
  const items = menuItems(container);
  const selected = items.find((item) => item.matches(useFocus ? ':focus' : '[selected]'));
  // emulate button enter key behavior for pseudo-focused selection
  if (e.key === 'Enter' && !useFocus) {
    e.preventDefault();
    selected?.click();
  }
  const dir = e.key === 'ArrowDown' ? 1 : e.key === 'ArrowUp' ? -1 : 0;
  // Left closes a submenu. Right opens the focused item's, on its first item.
  if (e.key === 'ArrowLeft' && (selected || el === container) && menuTrigger(container)?.matches('[k="item"]')) {
    container.hidePopover();
  }
  if (e.key === 'ArrowRight' && selected && menuTrigger(selected) === selected) {
    selected.click();
    menuItems(document.activeElement!)[0]?.focus();
  }
  // Up and Down are the item's, the container's, or anything's in a menu, such as
  // a search field. Any other field in a dialog keeps its own.
  if (!dir || !items[0] || !(box || selected || el === container || container.matches('[command]'))) return;
  e.preventDefault();
  const next = items[selected ? items.indexOf(selected) + dir : dir > 0 ? 0 : items.length - 1];
  if (!next) return;
  if (useFocus) next.focus();
  else {
    selected?.toggleAttribute('selected', false);
    next.toggleAttribute('selected', true);
    // What a screen reader announces, as focus stays in the input.
    el.ariaActiveDescendantElement = next;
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

const cssVar = (el: Element, name: string) => getComputedStyle(el).getPropertyValue(name).trim();

/** The dialog's --swipe axis, or '' when it isn't a swipe overlay right now. */
function swipeAxis(el: Element) {
  return el.matches?.('dialog[k]') ? cssVar(el, '--swipe') : '';
}

/* A bottom sheet dragged past the top of the screen is the screen, so the
 * browser's own chrome should match it rather than the page it buried — the
 * bit of native polish a web sheet usually misses.
 *
 * CSS says what colour (--k-theme-color on the sheet, defaulting to its own
 * surface); this says when. `theme-color` lives in a <meta>, which CSS can't
 * write, so something has to copy it — but nothing new has to watch for it:
 * the swipe control plane is already awake at exactly the two moments that
 * matter, a settled scroll and a close.
 *
 * kinu brings its own <meta> and takes it away again rather than editing the
 * page's, so whatever the page declared is still there, untouched, underneath.
 * It goes in front because the first matching element in tree order is the one
 * the browser uses. */
let themeMeta: HTMLMetaElement | undefined;
function themeColor(color: string) {
  themeMeta?.remove();
  if (color) {
    document.head.prepend(
      (themeMeta = Object.assign(document.createElement('meta'), {name: 'theme-color', content: color})),
    );
  }
}

function swipeToggle(e: ToggleEvent) {
  const el = e.target as HTMLDialogElement;
  const axis = swipeAxis(el);
  if (!axis) return;
  // Hand the chrome back as the sheet starts leaving, not after it has gone.
  if (e.newState !== 'open') return themeColor('');
  el.style.transitionDuration = '';
  requestAnimationFrame(() => {
    if (axis === '-x') el.scrollLeft = 0;
    else if (axis === 'x') el.scrollLeft = el.scrollWidth - el.clientWidth;
    // Bottom sheets open to their detent when one is set, otherwise all the
    // way. --k-drawer-height is a registered <length>, so the computed value is
    // already resolved to pixels and 0 (no detent) falls through to fully open.
    else el.scrollTop = parseFloat(cssVar(el, '--k-drawer-height')) || el.scrollHeight - el.clientHeight;
  });
}

// Boundaries are compared with tolerance, not equality: Apple platforms keep
// firing scroll events through a rubber-band overscroll with offsets that go
// negative (or past max), and fractional device pixel ratios mean the resting
// offset isn't reliably a whole number either.
function swipeSettle(e: Event) {
  const el = e.target as HTMLDialogElement;
  const axis = el.open && swipeAxis(el);
  if (!axis) return;
  const dismissed =
    axis === '-x' ? el.scrollLeft >= el.scrollWidth - el.clientWidth - 1
    : axis === 'x' ? el.scrollLeft <= 0
    : el.scrollTop <= 0;
  if (dismissed) {
    el.style.transitionDuration = '0s';
    el.close();
    return;
  }
  // The scroll offset *is* the exposed height of the sheet (see the rail in
  // drawer/style.css), so this reads as "the sheet is at least a viewport
  // tall" — i.e. it now covers the top of the screen. Sideways panels never
  // satisfy it, since their scrollTop stays 0.
  themeColor(el.scrollTop >= el.clientHeight ? cssVar(el, '--k-theme-color') : '');
}
