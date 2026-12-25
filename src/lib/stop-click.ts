/** Wraps a click handler so the click goes no further than its own element. */
export const stopClick =
  <E extends Event>(onClick?: ((e: E) => void) | null) =>
  (e: E) => {
    e.stopPropagation();
    onClick?.(e);
  };
