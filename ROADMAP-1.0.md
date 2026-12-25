# Kinu 1.0

**Draft, 2026-12-25.** Nothing here is agreed until Jason says so. This file covers what has to be true to
call Kinu 1.0. Which components to build, and which ideas are parked or dropped, stays in `ROADMAP.md`
(PR #131).

## What Kinu optimizes for

"Stated" means Jason wrote it. "Inferred" means it was read from reviews and design discussions, and may be wrong.

1. **Fewest bytes of JS, then CSS.** Stated.
2. **One behavior, no options.** Stated in the review of #38: "None of these options should exist. There is only one behavior."
3. **Reuse what the browser already has** before writing JS or inventing an API. Stated.
4. **No detection or swapping** when a simpler rule covers everyone, even if a few old browsers lose out. Inferred from the popover fallback discussion on #132.
5. **It should feel native.** Menus, sheets and view stacks are judged against iOS and macOS. Inferred.
6. **Never render during an animation.** Inferred from the ViewStack discussion on #145.
7. **Claims are measured, not asserted.** Inferred: "Are you sure?" is the most common review question.

## Metrics

`pnpm metrics` measures the first five from the built package. Baseline is `main` at `b3961b3`.

| Metric | Baseline | 1.0 target |
| --- | ---: | ---: |
| JS added by importing one `Button` (gzip) | 3,757 B | 350 B or less |
| JS for every component (gzip) | 5,837 B | Grows only with Jason's approval |
| CSS for every component (gzip) | 12,514 B | Tracked, no limit proposed |
| WCAG A/AA failures axe finds in the docs examples | 26, in 24 of 63 examples | 0 |
| Components missing from `llms.txt` | 18 of 64 | 0 |
| Interactive components with a real-browser test | 0 of 15 | 15 of 15 |
| Browser engines tested in CI | 0 of 3 | 3 of 3 |
| Published size claims that are correct | 0 of 4 | 4 of 4 |
| Open pull requests | 49 | 5 or fewer |

axe finds only some accessibility problems, so 0 is necessary and not sufficient. Some of the 26 are in the
example rather than the component, such as an input with no label. They count because people and models copy
the examples.

Not measured yet: interaction latency, behavior in real Safari and Firefox, and how often a model writes
correct Kinu code from `llms.txt`.

## Milestones

In order of impact. Each is done when every line under it is true.

### 1. Clear the queue

- Every open pull request is merged, closed, or has a named next step.
- #131 and #132 agree. #132 moves popovers to the Popover API, which #131's `ROADMAP.md` lists as parked (`PARK-1`).
- 0.4.0 is published. It fixes a drawer bug that leaves the page unusable after a swipe.

### 2. As small as promised

- Importing one component from the published package brings in only that component. Today it brings in about two
  thirds of the library, because the package is one file whose component definitions bundlers can't prove unused.
  In a prototype, publishing one file per module and marking only CSS as having side effects took `Button`
  from 3,757 to 260 B.
- The size benchmark measures the package, fully minified. Today it measures `src`, so it missed this.
- CI fails when JS grows without approval.
- Size claims in the README, architecture page, overview page and homepage come from the benchmark. They say 1.2 to 5 kB of JS
  and 4 to 6 kB of CSS. The real numbers are 5.8 and 12.5 kB.

### 3. Trustworthy

- CI runs lint and tests on every pull request.
- Each interactive component has a keyboard, focus and dismissal test in Chromium, Firefox and WebKit.
- axe reports 0 failures, in light and dark, and CI keeps it there.
- The dialog docs work as written. They import names the package doesn't export (#123).

### 4. API settled

- One rule for compound parts. Today `Popover` exports both `Popover.Trigger` and `PopoverTrigger`, and `Dialog` only `Dialog.Trigger`.
- Every prop Kinu adds is kept or removed on purpose.
- `llms.txt` is generated, so it can't drift (`FUN-4`).
- The browser versions Kinu supports are written down.
- No new components after this point until 1.0 ships.

### 5. Release candidate

- A release candidate has been out for two weeks with no breaking change.
- Someone has used it on a real iPhone and in desktop Safari and Firefox.
- A migration note covers every breaking change since 0.3.

## Who does what (proposed)

Once a week, Claude measures the metrics, updates the dashboard, takes the top unblocked item above, and
opens at most one pull request for it. It opens none while three of its own are waiting for review.

**Claude does alone:** measure, update the dashboard, fix its own pull requests, and rebase the ones it opened.

**Jason decides:** merging, publishing to npm, any new or changed API, any JS growth, dropping a browser, and
closing someone's pull request.

**What Jason gets:** one message a week with the decisions waiting, each with a recommendation, and nothing
when there are none.
