// Global hotkey singleton (CON-4 pattern). One keydown listener builds the
// pressed chord and clicks the matching `<Hotkey keys>` element, which fires
// its command on the command bus. No per-app keyboard handlers and no registry
// to keep in sync — the DOM is the registry.
//
// Chords are canonical: lowercase, modifiers in the order `mod` (⌘ on Apple,
// Ctrl elsewhere), `alt`, `shift`, then the key — e.g. `mod+shift+p`.
let hotkeysInstalled: boolean;

export function installHotkeys() {
  if (hotkeysInstalled || typeof document === 'undefined') return;
  hotkeysInstalled = true;

  addEventListener('keydown', (e) => {
    const key = e.key.toLowerCase();
    if (/^(control|meta|shift|alt)$/.test(key)) return;
    const mod = e.metaKey || e.ctrlKey;
    const chord =
      (mod ? 'mod+' : '') +
      (e.altKey ? 'alt+' : '') +
      (e.shiftKey ? 'shift+' : '') +
      (key === ' ' ? 'space' : key);

    // Bare-key chords are ignored while typing in a field; chords with
    // mod/alt still fire, so ⌘K works from anywhere.
    const t = e.target as HTMLElement;
    if (!mod && !e.altKey && (t.isContentEditable || /^(INPUT|TEXTAREA)$/.test(t.tagName))) {
      return;
    }

    const el = document.querySelector<HTMLElement>(
      `[k="hotkey"][keys="${chord}"]`,
    );
    if (el) {
      e.preventDefault();
      el.click();
    }
  });
}
