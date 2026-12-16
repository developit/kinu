import {useState} from 'preact/hooks';
import {Chip, TagsInput} from 'kinu';

export function Demo() {
  const [tags, setTags] = useState(['design', 'frontend']);
  const remove = (t: string) => setTags(tags.filter((x) => x !== t));
  return (
    <TagsInput style={{maxWidth: '24rem'}}>
      {tags.map((t) => (
        <Chip key={t}>
          {t}
          <input type="hidden" name="tags" value={t} />
          <Chip.Button aria-label={`Remove ${t}`} onClick={() => remove(t)}>
            ×
          </Chip.Button>
        </Chip>
      ))}
      <TagsInput.Field
        placeholder="Add a tag and press Enter…"
        onChange={(e) => {
          const v = e.currentTarget.value.trim();
          e.currentTarget.value = '';
          if (v && !tags.includes(v)) setTags([...tags, v]);
        }}
        onKeyDown={(e) => {
          if (e.key === 'Backspace' && !e.currentTarget.value && tags.length) {
            setTags(tags.slice(0, -1));
          }
        }}
      />
    </TagsInput>
  );
}

export const code = `const [tags, setTags] = useState(['design', 'frontend']);

<TagsInput>
  {tags.map((t) => (
    <Chip key={t}>
      {t}
      <input type="hidden" name="tags" value={t} />
      <Chip.Button
        aria-label={\`Remove \${t}\`}
        onClick={() => setTags(tags.filter((x) => x !== t))}
      >×</Chip.Button>
    </Chip>
  ))}
  <TagsInput.Field
    placeholder="Add a tag…"
    onChange={(e) => {
      // Native change fires on Enter and on blur.
      const v = e.currentTarget.value.trim();
      e.currentTarget.value = '';
      if (v && !tags.includes(v)) setTags([...tags, v]);
    }}
  />
</TagsInput>`;

export default {Demo, code};
