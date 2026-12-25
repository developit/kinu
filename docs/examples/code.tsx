import {Code} from 'kinu';

const snippet = `import {Button} from 'kinu';

export default () => <Button>Click me</Button>;`;

export function Demo() {
  return (
    <div style={{display: 'flex', flexDirection: 'column', gap: '1rem'}}>
      <pre>
        <Code>{snippet}</Code>
      </pre>
      <p>
        Install with <Code>npm i kinu</Code> and import what you need.
      </p>
    </div>
  );
}

export const code = `<pre><Code>{snippet}</Code></pre>

Install with <Code>npm i kinu</Code>.`;

export default {Demo, code};
