import {Split, SplitHandle} from 'kinu';

const pane = {padding: '1rem', overflow: 'auto'};

export function Demo() {
  return (
    <Split
      style={{height: '16rem', width: '100%', border: '1px solid hsl(var(--k-border))', borderRadius: 'var(--k-radius)', '--k-split-start': '7rem', '--k-split-end': '9rem'}}
    >
      <div style={pane}>Files</div>
      <SplitHandle aria-label="Resize files" defaultValue={20} />
      <div style={pane}>Editor</div>
    </Split>
  );
}

export const code = `<Split>
  <aside>Files</aside>
  <SplitHandle aria-label="Resize files" defaultValue={20} />
  <main>Editor</main>
</Split>`;

export default {Demo, code};
