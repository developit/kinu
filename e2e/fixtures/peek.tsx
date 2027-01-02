import {Accordion, Timeline, TimelineEntry} from 'kinu';
import {useState} from 'preact/hooks';

/** Steps that arrive one at a time, one of them with steps of its own. */
export function Demo() {
  const [n, setN] = useState(1);
  const [busy, setBusy] = useState(true);
  return (
    <>
      <button onClick={() => setN(n + 1)}>Add</button>
      <button onClick={() => setBusy(false)}>Finish</button>
      <Accordion peek busy={busy} id="steps">
        <summary>Working</summary>
        <Timeline>
          {Array.from({length: n}, (_, i) => (
            <TimelineEntry key={i} state={busy && i === n - 1 ? 'busy' : 'done'}>
              <b>Step {i + 1}</b>
              <span>{'a long description '.repeat(20)}</span>
              <time>1s</time>
            </TimelineEntry>
          ))}
        </Timeline>
      </Accordion>
      <Accordion peek busy id="nested">
        <summary>Checking</summary>
        <Timeline>
          {['one', 'two', 'three', 'four', 'five'].map((name) => (
            <TimelineEntry key={name} state="busy">
              <Accordion peek>
                <summary>
                  <b>Helper {name}</b>
                </summary>
                <Timeline>
                  <TimelineEntry state="done">Read</TimelineEntry>
                  <TimelineEntry state="failed">Ran</TimelineEntry>
                </Timeline>
              </Accordion>
            </TimelineEntry>
          ))}
          <TimelineEntry state="done">Wrote it up</TimelineEntry>
        </Timeline>
      </Accordion>
    </>
  );
}
