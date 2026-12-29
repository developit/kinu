import type {TargetedKeyboardEvent} from 'preact';

/**
 * The item that Left or Right moves to in the row handling `e`, wrapping at the
 * ends. `focusgroup` can replace this once Safari and Firefox have it.
 */
export function arrowTarget(e: TargetedKeyboardEvent<HTMLElement>, selector: string, from: unknown = e.target) {
  const dir = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
  const row = e.currentTarget;
  const items = [...row.querySelectorAll<HTMLElement>(selector)];
  const index = items.indexOf(from as HTMLElement);
  // Anything else in the row, such as a search field, keeps its own keys.
  if (dir && index >= 0) return items.at((index + (row.matches(':dir(rtl)') ? -dir : dir)) % items.length);
}
