export type Line = [sign: ' ' | '+' | '-', text: string];

/** The changed lines between two texts, with up to `around` unchanged ones on each side. */
export function diff(from = '', to = '', around = 1): Line[] {
  const a = from.split('\n');
  const b = to.split('\n');
  const longest = Array.from(
    {length: a.length + 1},
    () => new Uint16Array(b.length + 1),
  );
  for (let i = a.length; i--; )
    for (let j = b.length; j--; )
      longest[i][j] =
        a[i] === b[j]
          ? longest[i + 1][j + 1] + 1
          : Math.max(longest[i + 1][j], longest[i][j + 1]);
  const all: Line[] = [];
  for (let i = 0, j = 0; i < a.length || j < b.length; ) {
    if (i < a.length && j < b.length && a[i] === b[j]) {
      all.push([' ', a[i++]]);
      j++;
    } else if (
      i < a.length &&
      (j === b.length || longest[i + 1][j] >= longest[i][j + 1])
    )
      all.push(['-', a[i++]]);
    else all.push(['+', b[j++]]);
  }
  return all.filter(([sign, text], i) =>
    sign === ' '
      ? all
          .slice(Math.max(0, i - around), i + around + 1)
          .some((l) => l[0] !== ' ')
      : text || all.length < 3,
  );
}
export const count = (lines: Line[]) => [
  lines.filter((l) => l[0] === '+').length,
  lines.filter((l) => l[0] === '-').length,
];
