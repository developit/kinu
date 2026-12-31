# Kinu 1.0

**Updated 2026-12-30, at 0.5.1.** Targets are drafts until Jason agrees to them. This file covers what has to be true to
call Kinu 1.0. The live numbers are on the project dashboard.

## What Kinu optimizes for

"Stated" means Jason wrote it. "Inferred" means it was read from reviews and design discussions, and may be wrong.

1. **Fewest bytes of JS, then CSS.** Stated.
2. **One behavior, no options.** Stated in the review of #38: "None of these options should exist. There is only one behavior."
3. **Reuse what the browser already has** before writing JS or inventing an API. Stated.
4. **No detection or swapping** when a simpler rule covers everyone, even if a few old browsers lose out. Inferred from the popover fallback discussion on #132.
5. **It should feel native.** Menus, sheets and view stacks are judged against iOS and macOS. Inferred.
6. **Never render during an animation.** Inferred from the ViewStack discussion on #145.
7. **Claims are measured, not asserted.** Inferred: "Are you sure?" is the most common review question.
8. **Component count is not a goal.** Stated: extra components were "dumb ideas in service of increasing component count".
9. **App behavior belongs in apps**, as functions. Stated as a leaning, about `CopyButton` and `Hotkey`.
10. **Design lock-in is a cost.** Stated as a concern, about `Message`, `Thread` and `Composer`. Still open.
11. **Break the API now if it helps.** Stated: Kinu has no real users, so backwards compatibility is unimportant.

## Before a pull request reaches Jason

Jason sets direction. Claude scrutinizes the bytes, so Jason doesn't have to reject work for them.

1. **Measure.** The pull request shows gzipped JS against `main`, from the built package, for the whole library and
   for importing one component.
2. **Defend.** Each added byte of JS is traced to a behavior Jason wants, after a serious attempt to get it from CSS or the browser.
3. **Delete.** A skeptical pass over the diff looks for code, props and components to remove.

If the bytes can't be defended, Claude reworks or drops the change instead of asking. CSS size is reported but secondary.

## Metrics

`pnpm metrics` measures the first five from the built package, and CI fails when one passes its limit in `scripts/metrics.mjs`.

| Metric | Dec 25 | 0.5.1 | Draft 1.0 target |
| --- | ---: | ---: | ---: |
| JS added by importing one `Button` (gzip) | 3,757 B | 142 B | 350 B or less |
| JS for every component (gzip) | 5,837 B | 6,206 B | Grows only for a behavior Jason wants |
| CSS for every component (gzip) | 12,514 B | 16,789 B | Tracked, no limit |
| WCAG A/AA failures axe finds in the docs examples | 26 | 0 | 0 |
| Components missing from `llms.txt` | 18 | 0 | 0 |
| Browser engines tested in CI | 0 of 3 | 3 of 3 | 3 of 3 |
| Open pull requests, not counting releases | 50 | 3 | 5 or fewer |

axe finds only some accessibility problems, so 0 is necessary and not sufficient. Not measured: interaction latency, a real
screen reader, and how often a model writes correct Kinu code from `llms.txt`.

## What's left

In order.

1. **Settle the open pull requests.** #169 (consistent inputs), #131 (Rating, TagsInput) and #145 (ViewStack) each get merged or closed.
2. **Say what 1.0 promises.** Draft: a frozen API, tested accessibility, and current Chrome, Safari and Firefox. The oldest
   supported version of each is not written down yet.
3. **Close the API gaps.** Each one costs JS, so each is built and measured before it is kept:
   - Arrow keys in `Tree`.
   - `FieldDescription` announced with its input.
   - One tab stop for `Tabs`.
4. **Read every export and prop once more**, then stop adding components until 1.0. The component cuts are done (#156, #160).
5. **Try it on real devices.** CI runs Playwright's engines on Linux, which can't show these:
   - Chrome on Android: `SwipeItem`, `Split`, and `Combobox` with the on-screen keyboard.
   - Safari on a Mac and an iPhone: overlays, swipes and date fields.
   - A screen reader, and Windows high contrast.
6. **Release candidate.** Draft: two weeks with no breaking change, then 1.0.

## Ideas for after 1.0

Not commitments. Each closed pull request below has a starting point.

- Inline pickers, such as a `DatePicker` that shows a month grid (#53).
- `Calendar` as a real schedule view.
- One token that scales every control (#109).
- Arrow keys that move by position on screen (#114).

## Who does what

**Claude does alone:** make choices that are easy to reverse and note them in the pull request, measure, update the dashboard, and fix its own pull requests.

**Jason decides:** merging, publishing to npm, major API or design direction, and dropping a browser.
