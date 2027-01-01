import type {TargetedKeyboardEvent} from 'preact';

/** 1 for the key that points to the next item, -1 for the one that points back. Right and Left swap in RTL. */
export const arrowDirection = ({key, currentTarget}: TargetedKeyboardEvent<HTMLElement>) =>
  (key === 'ArrowRight' ? 1 : key === 'ArrowLeft' ? -1 : 0) * (currentTarget.matches(':dir(rtl)') ? -1 : 1);

/**
 * The item `dir` steps from `from` in the element handling `e`, wrapping at the
 * ends. `focusgroup` can replace this once Safari and Firefox have it.
 */
export function arrowTarget(
  e: TargetedKeyboardEvent<HTMLElement>,
  selector: string,
  from: unknown = e.target,
  dir = arrowDirection(e),
) {
  const items = [...e.currentTarget.querySelectorAll<HTMLElement>(selector)];
  const index = items.indexOf(from as HTMLElement);
  // Anything else in there, such as a search field, keeps its own keys.
  if (dir && index >= 0) return items.at((index + dir) % items.length);
}
