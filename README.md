# [kinu](https://kinu.sh) - Preact UI toolkit, 10x smaller than you think.

A hyper-minimal UI toolkit that feels like a Preact UI toolkit, but is actually progressively enhanced HTML. Where other UI toolkits implement logic and mappings in JS, Kinu does it all in CSS for maximal efficiency. Built for developers who value performance, simplicity, and the web platform.

## Why kinu?

- **🚀 Tiny Bundle**: ~6 kB JS + ~16 kB CSS (gzipped) for all components
- **⚡ Zero Re-renders**: No state, direct DOM reactions via native `commandFor` (polyfill included!)
- **🌐 Platform-Native**: Uses `<dialog>`, anchor positioning, form validation, etc
- **📦 Tree-Shakeable**: Import only what you use (`Button` alone is 142 bytes of JS)
- **🎨 Beautiful and themeable**: Override styles for components or define your own

## Screenshots

_Default unbranded style:_

<img src="https://raw.githubusercontent.com/developit/kinu/refs/heads/main/demo/public/kinu-light.png" width="790">

_Purple-tinted rounded style in dark mode:_

<img src="https://raw.githubusercontent.com/developit/kinu/refs/heads/main/demo/public/kinu-dark.png" width="772">

## Quick Start

```bash
pnpm add kinu
```

```tsx
import 'kinu/style.css';
import { Button, Dialog, Input } from 'kinu';

function App() {
  return (
    <>
      <Button variant="outline" size="lg">
        Click me
      </Button>

      <Dialog>
        <Dialog.Trigger>
          <Button>Open Dialog</Button>
        </Dialog.Trigger>
        <Dialog.Content aria-label="Hello World">
          <h2>Hello World</h2>
          <Input aria-label="Message" placeholder="Type something..." />
          <Dialog.Close><Button>Close</Button></Dialog.Close>
        </Dialog.Content>
      </Dialog>
    </>
  );
}
```

## Live Demo

Check out the [live demo](https://kinu.sh) to see all components in action.

## Documentation

- [Architecture Overview](./ARCHITECTURE.md) - Technical details and design decisions
- [Component reference](https://kinu.sh/docs)
- [llms.txt](./demo/public/llms.txt) for setup, common patterns and a linked index
- [llms-full.txt](./demo/public/llms-full.txt) for offline use with examples, props and styling

### Updating docs

Edit descriptions, example JSX and usage notes in [docs/metadata.mjs](./docs/metadata.mjs).
Edit foundation guides and Toast in [docs/pages](./docs/pages). The generator reads
public imports from `src/index.ts`, attached components from their TypeScript signatures
and prop descriptions and defaults from JSDoc. Keep each TSX block self-contained.
The demo's interactive examples live separately in `docs/examples`.

Run `pnpm run docs` and commit the resulting component pages, manifest and both text files.
`pnpm docs:check` checks examples against source and fails on stale files without writing.
After `pnpm build`, run `pnpm docs:check --dist` to check against the built package.
The demo regenerates docs at startup and before production builds.

## Development

```bash
# Run the demo app locally
cd demo
pnpm install
pnpm run dev
```

## License

MIT
