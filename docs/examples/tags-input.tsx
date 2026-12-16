import {useState} from 'preact/hooks';
import {TagsInput} from 'kinu';

export function Demo() {
  const [tags, setTags] = useState(['design', 'frontend']);
  const read = (form: HTMLFormElement) => new FormData(form).getAll('tags') as string[];
  return (
    <form
      style={{maxWidth: '24rem'}}
      onInput={(e) => setTags(read(e.currentTarget))}
      onChange={(e) => {
        const v = (e.target as HTMLElement).textContent!.trim();
        setTags([...new Set([...read(e.currentTarget), ...(v ? [v] : [])])]);
      }}
    >
      <TagsInput aria-label="Tags" placeholder="Add a tag and press Enter…">
        {tags.map((t) => (
          <TagsInput.Tag key={t} name="tags" value={t} />
        ))}
      </TagsInput>
    </form>
  );
}

export const code = `const [tags, setTags] = useState(['design', 'frontend']);
const read = (form) => new FormData(form).getAll('tags');

<form
  onInput={(e) => setTags(read(e.currentTarget))}        // a tag was deleted
  onChange={(e) => {                                      // Enter: e.target holds the typed text
    const v = e.target.textContent.trim();
    setTags([...new Set([...read(e.currentTarget), ...(v ? [v] : [])])]);
  }}
>
  <TagsInput aria-label="Tags" placeholder="Add a tag…">
    {tags.map((t) => <TagsInput.Tag key={t} name="tags" value={t} />)}
  </TagsInput>
</form>`;

export default {Demo, code};
