# Kinu size benchmarks

Generated at: 2026-12-24T17:43:39.080Z

## Aggregate scenarios

| Scenario | JS raw (KiB) | JS gzip (KiB) | CSS raw (KiB) | CSS gzip (KiB) | Total gzip (KiB) |
| --- | ---: | ---: | ---: | ---: | ---: |
| One component (Button) | 0.51 | 0.31 | 2.76 | 0.76 | 1.07 |
| A few components (Button + Input + Dialog + Popover + Tabs) | 5.46 | 1.99 | 13.92 | 2.81 | 4.8 |
| Nearly all components (namespace import) | 30.18 | 8.35 | 87.61 | 15.19 | 23.54 |

## Per-component (isolated import)

Each row is one component built in isolation — its JS plus the CSS its `style.css` pulls in. Use it to attribute size regressions and to check a component against its budget in `ROADMAP.md`. Run with `BENCH_QUICK=1` to skip this matrix.

| Component | JS raw (KiB) | JS gzip (KiB) | CSS raw (KiB) | CSS gzip (KiB) | Total gzip (KiB) |
| --- | ---: | ---: | ---: | ---: | ---: |
| dropdown-menu | 6.74 | 2.41 | 8.94 | 2 | 4.41 |
| context-menu | 4.79 | 1.79 | 9.89 | 2.13 | 3.93 |
| combobox | 4.19 | 1.56 | 9.27 | 2.07 | 3.63 |
| command | 6.42 | 2.35 | 2.6 | 0.88 | 3.23 |
| popover | 4.47 | 1.63 | 7.25 | 1.59 | 3.23 |
| sidebar | 4.57 | 1.71 | 3.32 | 1.19 | 2.9 |
| drawer | 4.2 | 1.58 | 2.87 | 0.89 | 2.47 |
| number-field | 3.1 | 1.25 | 5.25 | 1.19 | 2.44 |
| sheet | 4.26 | 1.59 | 2.04 | 0.68 | 2.28 |
| password-input | 2.86 | 1.2 | 2.51 | 0.62 | 1.82 |
| listbox | 3.16 | 1.27 | 1.14 | 0.53 | 1.81 |
| dialog | 3.28 | 1.34 | 0.94 | 0.38 | 1.72 |
| alert-dialog | 3.24 | 1.34 | 0.94 | 0.38 | 1.71 |
| spinner | 0.28 | 0.19 | 7.39 | 1.47 | 1.66 |
| carousel | 3.25 | 1.29 | 0.67 | 0.36 | 1.65 |
| list | 2.38 | 1.04 | 1.11 | 0.48 | 1.52 |
| tags-input | 0.92 | 0.53 | 2.92 | 0.91 | 1.44 |
| hotkey | 2.51 | 1.16 | 0.02 | 0.04 | 1.2 |
| code | 1.35 | 0.66 | 1.09 | 0.46 | 1.11 |
| chip | 0.99 | 0.49 | 1.93 | 0.6 | 1.1 |
| button | 0.51 | 0.31 | 2.76 | 0.76 | 1.07 |
| composer | 1.27 | 0.62 | 1.05 | 0.43 | 1.05 |
| copy-button | 1.33 | 0.65 | 0.74 | 0.35 | 1 |
| select | 0.28 | 0.19 | 1.83 | 0.77 | 0.96 |
| item | 1.06 | 0.52 | 0.69 | 0.4 | 0.92 |
| tabs | 0.36 | 0.23 | 1.86 | 0.68 | 0.91 |
| status | 0.27 | 0.2 | 2.1 | 0.7 | 0.9 |
| slider | 1.05 | 0.53 | 0.98 | 0.35 | 0.88 |
| tree | 0.49 | 0.29 | 1.58 | 0.59 | 0.88 |
| rating | 0.5 | 0.32 | 1.31 | 0.55 | 0.88 |
| input | 0.57 | 0.34 | 1.12 | 0.46 | 0.8 |
| toggle | 0.83 | 0.44 | 0.84 | 0.35 | 0.79 |
| progress-ring | 0.29 | 0.2 | 1.67 | 0.56 | 0.76 |
| otp | 0.52 | 0.33 | 0.76 | 0.39 | 0.72 |
| collapsible | 0.97 | 0.5 | 0.45 | 0.22 | 0.71 |
| accordion | 0.28 | 0.2 | 1.17 | 0.51 | 0.71 |
| tooltip | 0.28 | 0.19 | 1.41 | 0.5 | 0.69 |
| checkbox | 0.44 | 0.28 | 0.86 | 0.39 | 0.67 |
| stepper | 0.32 | 0.22 | 1.06 | 0.44 | 0.66 |
| switch | 0.46 | 0.29 | 0.76 | 0.36 | 0.65 |
| radio-group | 0.48 | 0.3 | 0.69 | 0.35 | 0.65 |
| avatar | 0.52 | 0.32 | 0.58 | 0.31 | 0.64 |
| textarea | 0.28 | 0.2 | 0.91 | 0.42 | 0.62 |
| prose | 0.27 | 0.19 | 1.01 | 0.42 | 0.61 |
| input-group | 0.29 | 0.21 | 1.57 | 0.39 | 0.6 |
| timeline | 0.33 | 0.22 | 0.83 | 0.38 | 0.6 |
| field | 0.59 | 0.34 | 0.51 | 0.24 | 0.58 |
| hover-card | 0.4 | 0.24 | 0.63 | 0.33 | 0.58 |
| message | 0.4 | 0.25 | 0.76 | 0.32 | 0.57 |
| menubar | 0.67 | 0.41 | 0.2 | 0.16 | 0.57 |
| pagination | 0.61 | 0.33 | 0.42 | 0.22 | 0.55 |
| color-picker | 0.44 | 0.29 | 0.6 | 0.26 | 0.55 |
| badge | 0.27 | 0.19 | 0.98 | 0.35 | 0.55 |
| file-upload | 0.44 | 0.29 | 0.41 | 0.23 | 0.52 |
| indicator | 0.28 | 0.2 | 0.87 | 0.3 | 0.5 |
| app-shell | 0.52 | 0.29 | 0.38 | 0.21 | 0.5 |
| stat | 0.42 | 0.26 | 0.48 | 0.23 | 0.49 |
| cluster | 0.28 | 0.19 | 0.92 | 0.27 | 0.46 |
| row | 0.26 | 0.19 | 0.86 | 0.27 | 0.46 |
| grid | 0.26 | 0.19 | 0.89 | 0.26 | 0.45 |
| meter | 0.27 | 0.19 | 0.76 | 0.25 | 0.44 |
| stack | 0.27 | 0.19 | 0.82 | 0.25 | 0.44 |
| skeleton | 0.28 | 0.2 | 0.38 | 0.24 | 0.44 |
| navigation-menu | 0.47 | 0.25 | 0.26 | 0.18 | 0.43 |
| breadcrumb | 0.44 | 0.25 | 0.29 | 0.17 | 0.43 |
| form | 0.6 | 0.37 | 0.03 | 0.05 | 0.42 |
| alert | 0.27 | 0.19 | 0.66 | 0.23 | 0.42 |
| progress | 0.28 | 0.2 | 0.43 | 0.21 | 0.4 |
| toggle-group | 0.28 | 0.2 | 0.41 | 0.19 | 0.4 |
| table | 0.27 | 0.19 | 0.3 | 0.2 | 0.39 |
| time-picker | 0.44 | 0.28 | 0.1 | 0.1 | 0.39 |
| date-picker | 0.44 | 0.28 | 0.1 | 0.1 | 0.39 |
| empty | 0.27 | 0.19 | 0.25 | 0.19 | 0.38 |
| kbd | 0.26 | 0.19 | 0.27 | 0.19 | 0.38 |
| calendar | 0.44 | 0.28 | 0.1 | 0.1 | 0.38 |
| thread | 0.27 | 0.19 | 0.25 | 0.17 | 0.36 |
| card | 0.26 | 0.19 | 0.29 | 0.17 | 0.35 |
| aspect-ratio | 0.32 | 0.23 | 0.15 | 0.12 | 0.35 |
| resizable | 0.28 | 0.2 | 0.15 | 0.13 | 0.33 |
| label | 0.27 | 0.19 | 0.13 | 0.13 | 0.32 |
| spacer | 0.27 | 0.19 | 0.25 | 0.11 | 0.3 |
| separator | 0.28 | 0.2 | 0.07 | 0.09 | 0.29 |
| center | 0.27 | 0.19 | 0.1 | 0.08 | 0.28 |
| scroll-area | 0.28 | 0.2 | 0.03 | 0.05 | 0.25 |
| typography | 0 | 0.02 | 0.1 | 0.1 | 0.13 |
