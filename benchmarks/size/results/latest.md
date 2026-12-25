# Kinu size benchmarks

Generated at: 2026-12-25T04:14:17.168Z

## Aggregate scenarios

| Scenario | JS raw (KiB) | JS gzip (KiB) | CSS raw (KiB) | CSS gzip (KiB) | Total gzip (KiB) |
| --- | ---: | ---: | ---: | ---: | ---: |
| One component (Button) | 0.51 | 0.31 | 2.77 | 0.76 | 1.07 |
| A few components (Button + Input + Dialog + Popover + Tabs) | 5.42 | 2.14 | 17.29 | 3.4 | 5.54 |
| Nearly all components (namespace import) | 22.83 | 7.42 | 95.57 | 17.09 | 24.51 |

## Per-component (isolated import)

Each row is one component built in isolation — its JS plus the CSS its `style.css` pulls in. Use it to attribute size regressions. Run with `BENCH_QUICK=1` to skip this matrix.

| Component | JS raw (KiB) | JS gzip (KiB) | CSS raw (KiB) | CSS gzip (KiB) | Total gzip (KiB) |
| --- | ---: | ---: | ---: | ---: | ---: |
| context-menu | 7.28 | 2.77 | 17.29 | 3.57 | 6.34 |
| dropdown-menu | 7.13 | 2.68 | 16.43 | 3.45 | 6.13 |
| combobox | 4.32 | 1.78 | 16.77 | 3.51 | 5.29 |
| popover | 4.87 | 1.9 | 10.54 | 2.18 | 4.08 |
| sidebar | 5.09 | 2.03 | 3.72 | 1.26 | 3.28 |
| drawer | 4.8 | 1.94 | 3.48 | 1.06 | 2.99 |
| carousel | 5.02 | 1.97 | 1.35 | 0.54 | 2.51 |
| sheet | 4.61 | 1.83 | 2.1 | 0.69 | 2.51 |
| alert-dialog | 4.58 | 1.81 | 0.97 | 0.39 | 2.19 |
| listbox | 3.42 | 1.49 | 1.64 | 0.69 | 2.18 |
| dialog | 4.5 | 1.78 | 0.97 | 0.39 | 2.16 |
| select | 0.28 | 0.19 | 4.93 | 1.6 | 1.79 |
| list | 2.69 | 1.23 | 1.19 | 0.52 | 1.75 |
| spinner | 0.28 | 0.19 | 7.39 | 1.47 | 1.66 |
| tags-input | 0.95 | 0.52 | 2.92 | 0.91 | 1.43 |
| chip | 0.99 | 0.49 | 1.93 | 0.6 | 1.1 |
| button | 0.51 | 0.31 | 2.77 | 0.76 | 1.07 |
| status | 0.27 | 0.2 | 2.58 | 0.8 | 0.99 |
| rating | 0.52 | 0.34 | 1.61 | 0.63 | 0.98 |
| tabs | 0.36 | 0.23 | 1.91 | 0.69 | 0.92 |
| tree | 0.49 | 0.29 | 1.69 | 0.63 | 0.92 |
| item | 1.06 | 0.52 | 0.69 | 0.4 | 0.92 |
| slider | 1.05 | 0.53 | 0.98 | 0.36 | 0.89 |
| toggle | 0.83 | 0.44 | 0.85 | 0.36 | 0.8 |
| input | 0.57 | 0.34 | 1.12 | 0.46 | 0.8 |
| tooltip | 0.28 | 0.19 | 1.89 | 0.59 | 0.78 |
| progress-ring | 0.29 | 0.2 | 1.67 | 0.56 | 0.76 |
| otp | 0.52 | 0.33 | 0.76 | 0.39 | 0.72 |
| collapsible | 0.97 | 0.5 | 0.45 | 0.22 | 0.71 |
| accordion | 0.28 | 0.2 | 1.17 | 0.51 | 0.71 |
| stepper | 0.28 | 0.21 | 1.22 | 0.48 | 0.69 |
| checkbox | 0.44 | 0.28 | 0.88 | 0.4 | 0.68 |
| switch | 0.46 | 0.29 | 0.76 | 0.36 | 0.65 |
| radio-group | 0.48 | 0.3 | 0.69 | 0.35 | 0.65 |
| avatar | 0.52 | 0.32 | 0.58 | 0.31 | 0.64 |
| grid | 0.28 | 0.21 | 1.39 | 0.42 | 0.63 |
| textarea | 0.28 | 0.2 | 0.91 | 0.42 | 0.62 |
| prose | 0.27 | 0.19 | 1.01 | 0.42 | 0.61 |
| input-group | 0.29 | 0.21 | 1.58 | 0.4 | 0.6 |
| timeline | 0.33 | 0.22 | 0.83 | 0.38 | 0.6 |
| field | 0.59 | 0.34 | 0.51 | 0.24 | 0.58 |
| scroll-area | 0.28 | 0.2 | 0.86 | 0.37 | 0.57 |
| menubar | 0.67 | 0.41 | 0.2 | 0.16 | 0.57 |
| pagination | 0.61 | 0.33 | 0.43 | 0.22 | 0.56 |
| badge | 0.27 | 0.19 | 0.99 | 0.36 | 0.55 |
| color-picker | 0.44 | 0.29 | 0.61 | 0.26 | 0.55 |
| table | 0.27 | 0.19 | 0.6 | 0.33 | 0.52 |
| file-upload | 0.44 | 0.29 | 0.41 | 0.23 | 0.52 |
| indicator | 0.3 | 0.21 | 0.87 | 0.3 | 0.52 |
| row | 0.28 | 0.2 | 0.82 | 0.3 | 0.5 |
| stack | 0.28 | 0.21 | 0.79 | 0.29 | 0.5 |
| skeleton | 0.28 | 0.2 | 0.4 | 0.25 | 0.45 |
| meter | 0.27 | 0.19 | 0.76 | 0.25 | 0.45 |
| code | 0.28 | 0.21 | 0.31 | 0.23 | 0.43 |
| navigation-menu | 0.47 | 0.25 | 0.26 | 0.18 | 0.43 |
| breadcrumb | 0.44 | 0.25 | 0.29 | 0.17 | 0.43 |
| progress | 0.28 | 0.2 | 0.43 | 0.21 | 0.4 |
| time-picker | 0.44 | 0.28 | 0.12 | 0.12 | 0.4 |
| date-picker | 0.44 | 0.28 | 0.12 | 0.12 | 0.4 |
| toggle-group | 0.28 | 0.2 | 0.41 | 0.19 | 0.4 |
| calendar | 0.44 | 0.28 | 0.11 | 0.11 | 0.39 |
| kbd | 0.26 | 0.19 | 0.29 | 0.2 | 0.39 |
| empty | 0.27 | 0.19 | 0.25 | 0.19 | 0.38 |
| alert | 0.27 | 0.19 | 0.57 | 0.19 | 0.38 |
| card | 0.26 | 0.19 | 0.29 | 0.17 | 0.36 |
| aspect-ratio | 0.32 | 0.23 | 0.15 | 0.12 | 0.35 |
| resizable | 0.28 | 0.2 | 0.15 | 0.13 | 0.33 |
| label | 0.27 | 0.19 | 0.13 | 0.13 | 0.32 |
| separator | 0.28 | 0.2 | 0.07 | 0.09 | 0.29 |
| typography | 0 | 0.02 | 0.1 | 0.1 | 0.13 |
