import {Accordion, Button, Timeline, TimelineEntry} from 'kinu';
import {useEffect, useState} from 'preact/hooks';

type Step = [verb: string, text: string, time: string, output?: string];

const steps: Step[] = [
  ['Read', 'the bug report', '0.8s'],
  ['Searched', 'for orientation, 12 matches', '0.6s'],
  ['Read', 'upload/resize.ts', '0.9s'],
  ['Edited', 'upload/resize.ts', '+3 −1'],
  ['Ran', 'pnpm test upload', '1.2s', 'resize.test.ts:41\nexpected 3024 × 4032, got 4032 × 3024'],
  ['Edited', 'upload/resize.ts', '+1 −1'],
  ['Ran', 'pnpm test upload', '1.1s'],
];

/** The steps of an agent, which roll by while it works and then fold away. */
function AgentSteps() {
  const [n, setN] = useState(1);
  const busy = n <= steps.length;
  useEffect(() => {
    if (!busy) return;
    const timer = setTimeout(() => setN(n + 1), 1000);
    return () => clearTimeout(timer);
  }, [n]);
  const label = busy ? 'Fixing the rotation' : 'Changed 1 file, ran tests';
  return (
    <div style={{minHeight: '9rem'}}>
      <Accordion peek busy={busy}>
        <summary>
          <span key={label}>{label}</span>
        </summary>
        <Timeline>
          {steps.slice(0, n).map(([verb, text, time, output], i) => (
            <TimelineEntry key={i} state={i === n - 1 ? 'busy' : output ? 'failed' : 'done'}>
              <b>{verb}</b>
              <span>{text}</span>
              {i < n - 1 && <time>{time}</time>}
              {i < n - 1 && output && <pre>{output}</pre>}
            </TimelineEntry>
          ))}
        </Timeline>
      </Accordion>
      {!busy && (
        <Button size="sm" variant="secondary" style={{marginTop: '0.5rem'}} onClick={() => setN(1)}>
          Run again
        </Button>
      )}
    </div>
  );
}

export function Demo() {
  return (
    <div style={{display: 'flex', flexDirection: 'column', gap: '2rem'}}>
      <div>
        <Accordion name="accordion-demo">
          <summary>More Info</summary>
          <p style={{margin: '0.5rem 0 0 0'}}>
            Hidden content that becomes visible when the summary is clicked.
          </p>
        </Accordion>
        <Accordion name="accordion-demo">
          <summary>Second Item</summary>
          <p style={{margin: '0.5rem 0 0 0'}}>
            Other hidden content that becomes visible when the summary is clicked.
          </p>
        </Accordion>
      </div>

      <div>
        <p style={{margin: '0 0 0.5rem 0', fontSize: '0.875rem', opacity: 0.7}}>
          FAQ — only one open at a time (`name="faq"`):
        </p>
        <Accordion name="faq">
          <summary>What is Kinu?</summary>
          <p style={{margin: '0.5rem 0 0 0'}}>
            A tiny Preact UI toolkit that leans on native HTML and CSS.
          </p>
        </Accordion>
        <Accordion name="faq">
          <summary>How small is it?</summary>
          <p style={{margin: '0.5rem 0 0 0'}}>
            Around 6 KB of JavaScript, gzipped.
          </p>
        </Accordion>
        <Accordion name="faq">
          <summary>Does it ship runtime CSS-in-JS?</summary>
          <p style={{margin: '0.5rem 0 0 0'}}>
            No. Kinu uses a static CSS file you import once.
          </p>
        </Accordion>
      </div>

      <AgentSteps />
    </div>
  );
}

export const code = `<Accordion name="faq">
  <summary>Question 1</summary>
  <p>Answer.</p>
</Accordion>
<Accordion name="faq">
  <summary>Question 2</summary>
  <p>Only one open at a time.</p>
</Accordion>

<Accordion peek busy={running}>
  <summary>
    <span key={label}>{label}</span>
  </summary>
  <Timeline>
    <TimelineEntry state="done">
      <b>Read</b>
      <span>upload/resize.ts</span>
      <time>0.9s</time>
    </TimelineEntry>
    <TimelineEntry state="failed">
      <b>Ran</b>
      <span>pnpm test</span>
      <pre>expected 3024, got 4032</pre>
    </TimelineEntry>
    <TimelineEntry state="busy">
      <b>Edited</b>
      <span>upload/resize.ts</span>
    </TimelineEntry>
  </Timeline>
</Accordion>`;

export default {Demo, code};
