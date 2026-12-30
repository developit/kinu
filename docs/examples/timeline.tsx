import {Timeline, TimelineEntry} from 'kinu';

export function Demo() {
  return (
    <Timeline style={{maxWidth: '28rem'}}>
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
</Timeline>`;

export default {Demo, code};
