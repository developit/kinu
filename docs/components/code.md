# Code

Inline code and code blocks.

## Usage

```tsx
import {Code} from 'kinu';

<Code>npm i kinu</Code>

<pre><Code>{snippet}</Code></pre>
```

## Exports

| Name | Description | Rendered HTML |
| --- | --- | --- |
| Code | Component | `<code k="code">` |

## Notes

- Renders `<code>`. Inside a `<pre>` it becomes a block that scrolls sideways, which is the standard HTML for a code block.
- No highlighter in core: pass pre-highlighted markup as children. `Prose` already styles nested `<pre><code>`.

---

_Source: `src/components/code/index.tsx`
