/**
 * Shared click-to-copy wiring for CopyButton and Code.Copy: copy `text()` on
 * click, flag `[copied]` for 1.2s on success (the label swap is pure CSS), and
 * stay silent if the clipboard is blocked. Returns the ref-callback cleanup.
 * `navigator` is only touched inside the click handler, so it's SSR-safe.
 */
export function copyOnClick(el: HTMLElement, text: () => string) {
  const onClick = () =>
    navigator.clipboard.writeText(text()).then(() => {
      el.toggleAttribute('copied', true);
      setTimeout(() => el.toggleAttribute('copied', false), 1200);
    }, () => {});
  el.addEventListener('click', onClick);
  return () => el.removeEventListener('click', onClick);
}
