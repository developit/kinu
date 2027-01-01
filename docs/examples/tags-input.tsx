import {useState} from 'preact/hooks';
import {Button, Input, TagsInput, TagsInputTag, toast} from 'kinu';

export function Demo() {
  const [tags, setTags] = useState(['design', 'frontend']);
  return (
    <div style={{display: 'grid', gap: '1rem'}}>
      <form
        style={{display: 'grid', gap: '0.5rem', justifyItems: 'start'}}
        onSubmit={(e) => {
          e.preventDefault();
          const data = new FormData(e.currentTarget);
          toast.show(data.getAll('tags').join(', '), {title: 'Submitted'});
        }}
      >
        <TagsInput aria-label="Tags" style={{width: '100%'}}>
          {tags.map((t) => (
            <TagsInputTag
              key={t}
              name="tags"
              value={t}
              onChange={() => setTags(tags.filter((x) => x !== t))}
            />
          ))}
          <Input
            form=""
            aria-label="Add a tag"
            placeholder="Add a tag and press Enter…"
            onChange={(e) => {
              const v = e.currentTarget.value.trim();
              e.currentTarget.value = '';
              if (v && !tags.includes(v)) setTags([...tags, v]);
            }}
          />
        </TagsInput>
        <Button type="submit">Save</Button>
      </form>
      <TagsInput aria-label="Disabled tags" disabled>
        <TagsInputTag value="read" />
        <TagsInputTag value="only" />
        <Input form="" aria-label="Add a tag" />
      </TagsInput>
    </div>
  );
}

export const code = `const [tags, setTags] = useState(['design', 'frontend']);

<TagsInput aria-label="Tags">
  {tags.map((t) => (
    <TagsInputTag
      key={t}
      name="tags"
      value={t}
      onChange={() => setTags(tags.filter((x) => x !== t))}
    />
  ))}
  <Input
    form=""
    aria-label="Add a tag"
    placeholder="Add a tag…"
    onChange={(e) => {
      const v = e.currentTarget.value.trim();
      e.currentTarget.value = '';
      if (v && !tags.includes(v)) setTags([...tags, v]);
    }}
  />
</TagsInput>`;

export default {Demo, code};
