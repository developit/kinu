import {Chip} from 'kinu';
import {useState} from 'preact/hooks';

const initial = ['React', 'Preact', 'Vue', 'Svelte'];

export function Demo() {
  const [tags, setTags] = useState(initial);
  const [unread, setUnread] = useState(true);
  return (
    <div style={{display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'center'}}>
      {tags.map((tag) => (
        <Chip key={tag}>
          {tag}
          <Chip.Button aria-label={`Remove ${tag}`} onClick={() => setTags(tags.filter((t) => t !== tag))}>
            ×
          </Chip.Button>
        </Chip>
      ))}
      <Chip selected={unread} aria-pressed={unread} onClick={() => setUnread(!unread)}>
        Unread
      </Chip>
      <Chip variant="primary">Primary</Chip>
      <Chip variant="destructive">Destructive</Chip>
      <Chip variant="outline">Outline</Chip>
    </div>
  );
}

export const code = `<Chip>
  React
  <Chip.Button aria-label="Remove React" onClick={onRemove}>×</Chip.Button>
</Chip>

<Chip selected={on} aria-pressed={on} onClick={toggle}>Unread</Chip>`;

export default {Demo, code};
