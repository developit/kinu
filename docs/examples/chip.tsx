import {Chip, ChipButton} from 'kinu';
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
          <ChipButton aria-label={`Remove ${tag}`} onClick={() => setTags(tags.filter((t) => t !== tag))}>
            ×
          </ChipButton>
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
  <ChipButton aria-label="Remove React" onClick={onRemove}>×</ChipButton>
</Chip>

<Chip selected={on} aria-pressed={on} onClick={toggle}>Unread</Chip>`;

export default {Demo, code};
