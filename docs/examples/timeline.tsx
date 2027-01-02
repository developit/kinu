import {Timeline, TimelineEntry} from 'kinu';

export function Demo() {
  return (
    <div style={{display: 'grid', gap: '2rem', maxWidth: '28rem'}}>
      <Timeline>
        <TimelineEntry>
          <span>Jason pushed 3 commits to <code>main</code>.</span>
          <time>2h ago</time>
        </TimelineEntry>
        <TimelineEntry>
          CI passed on #234.
          <time>5h ago</time>
        </TimelineEntry>
        <TimelineEntry>
          <span>Merged <strong>Add Timeline component</strong>.</span>
          <time>yesterday</time>
        </TimelineEntry>
        <TimelineEntry>
          <span>Released <code>v0.2.0</code>.</span>
          <time dateTime="2024-03-14">Mar 14</time>
        </TimelineEntry>
      </Timeline>

      <Timeline>
        <TimelineEntry state="done">
          Build
          <time>42s</time>
        </TimelineEntry>
        <TimelineEntry state="failed">
          Lint
          <time>8s</time>
        </TimelineEntry>
        <TimelineEntry state="stopped">Size check</TimelineEntry>
        <TimelineEntry state="busy">Browser tests</TimelineEntry>
        <TimelineEntry state="next">Deploy</TimelineEntry>
      </Timeline>
    </div>
  );
}

export const code = `<Timeline>
  <TimelineEntry>
    Jason pushed 3 commits
    <time>2h ago</time>
  </TimelineEntry>
  <TimelineEntry>
    Merged #234
    <time>yesterday</time>
  </TimelineEntry>
</Timeline>

<Timeline>
  <TimelineEntry state="done">Build</TimelineEntry>
  <TimelineEntry state="busy">Browser tests</TimelineEntry>
  <TimelineEntry state="next">Deploy</TimelineEntry>
</Timeline>`;

export default {Demo, code};
