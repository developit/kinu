import {useState} from 'preact/hooks';
import {TagsInput} from 'kinu';

export function Demo() {
  const [tags, setTags] = useState(['design', 'frontend']);
  return (
    <TagsInput style={{maxWidth: '24rem'}}>
      {tags.map((t) => (
        <TagsInput.Tag
          key={t}
          name="tags"
          value={t}
          onChange={() => setTags(tags.filter((x) => x !== t))}
        />
      ))}
      <TagsInput.Field
        placeholder="Add a tag and press Enter…"
        onChange={(e) => {
          const v = e.currentTarget.value.trim();
          e.currentTarget.value = '';
          if (v && !tags.includes(v)) setTags([...tags, v]);
        }}
      />
    </TagsInput>
  );
}

export const code = `const [tags, setTags] = useState(['design', 'frontend']);

<TagsInput>
  {tags.map((t) => (
    <TagsInput.Tag
      key={t}
      name="tags"
      value={t}
      onChange={() => setTags(tags.filter((x) => x !== t))}
    />
  ))}
  <TagsInput.Field
    placeholder="Add a tag…"
    onChange={(e) => {
      const v = e.currentTarget.value.trim();
      e.currentTarget.value = '';
      if (v && !tags.includes(v)) setTags([...tags, v]);
    }}
  />
</TagsInput>`;

export default {Demo, code};
