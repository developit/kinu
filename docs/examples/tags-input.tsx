import {useState} from 'preact/hooks';
import {TagsInput} from 'kinu';

export function Demo() {
  const [tags, setTags] = useState(['design', 'frontend']);
  return (
    <TagsInput
      style={{maxWidth: '24rem'}}
      onChange={(e) => setTags(TagsInput.values(e))}
    >
      {tags.map((t) => (
        <TagsInput.Tag key={t} name="tags" value={t} />
      ))}
      <TagsInput.Field placeholder="Add a tag and press Enter…" />
    </TagsInput>
  );
}

export const code = `const [tags, setTags] = useState(['design', 'frontend']);

<TagsInput onChange={(e) => setTags(TagsInput.values(e))}>
  {tags.map((t) => <TagsInput.Tag key={t} name="tags" value={t} />)}
  <TagsInput.Field placeholder="Add a tag…" />
</TagsInput>`;

export default {Demo, code};
