import {Button, ScrollArea} from 'kinu';
import {useState} from 'preact/hooks';

export function Demo() {
  const [lines, setLines] = useState([1, 2, 3, 4, 5]);
  return (
    <div style={{display: 'grid', gap: '1rem'}}>
      <ScrollArea
        role="region"
        aria-label="Example text"
        tabIndex={0}
        style={{
          height: '100px',
          border: '1px solid hsl(var(--k-border))',
          padding: '0.5rem',
        }}
      >
        <p>Scrollable content</p>
        <p>Line 2</p>
        <p>Line 3</p>
        <p>Line 4</p>
        <p>Line 5</p>
        <p>Line 6</p>
      </ScrollArea>
      <ScrollArea
        role="log"
        aria-label="Example log"
        tabIndex={0}
        stick
        style={{
          height: '100px',
          border: '1px solid hsl(var(--k-border))',
          padding: '0.5rem',
        }}
      >
        <div>
          {lines.map((n) => (
            <p key={n}>Log line {n}</p>
          ))}
        </div>
      </ScrollArea>
      <Button onClick={() => setLines([...lines, lines.length + 1])}>
        Add a line
      </Button>
    </div>
  );
}

export const code = `<ScrollArea role="region" aria-label="Example text" tabIndex={0} style={{height: "100px"}}>...</ScrollArea>

// Stays at the bottom as content grows
<ScrollArea stick role="log" aria-label="Build log" tabIndex={0} style={{height: "100px"}}>
  <div>{lines.map((l) => <p key={l.id}>{l.text}</p>)}</div>
</ScrollArea>`;

export default {Demo, code};
