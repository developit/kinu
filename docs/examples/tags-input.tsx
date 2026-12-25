import {useState} from 'preact/hooks';
import {Button, Field, Input, Stack, TagsInput, toast} from 'kinu';

export function Demo() {
  const [tags, setTags] = useState(['design', 'frontend']);
  return (
    <Stack>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          const data = new FormData(e.currentTarget);
          toast.show(data.getAll('tags').join(', '), {title: 'Submitted'});
        }}
      >
        <Stack gap="sm" align="start">
          <TagsInput aria-label="Tags" style={{width: '100%'}}>
            {tags.map((t) => (
              <TagsInput.Tag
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
              list="tag-ideas"
              onChange={(e) => {
                const v = e.currentTarget.value.trim();
                e.currentTarget.value = '';
                if (v && !tags.includes(v)) setTags([...tags, v]);
              }}
            />
          </TagsInput>
          <datalist id="tag-ideas">
            <option value="accessibility" />
            <option value="performance" />
            <option value="testing" />
          </datalist>
          <Button type="submit">Save</Button>
        </Stack>
      </form>
      <Field>
        <Field.Label>Disabled</Field.Label>
        <TagsInput aria-label="Disabled tags" disabled>
          <TagsInput.Tag value="read" />
          <TagsInput.Tag value="only" />
          <Input form="" aria-label="Add a tag" />
        </TagsInput>
      </Field>
    </Stack>
  );
}

export const code = `const [tags, setTags] = useState(['design', 'frontend']);

<TagsInput aria-label="Tags">
  {tags.map((t) => (
    <TagsInput.Tag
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
