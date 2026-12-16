import {createSimpleComponent} from '../../lib/create-simple-component';
import type {TagsInputOwnProps, TagsInputProps} from './types';
// Pull in Chip styling so the imperatively-created tag chips are styled even
// when TagsInput is imported on its own.
import '../chip/style.css';
import './style.css';

// TagsInput is the one place a little array state is honest. Rather than a
// framework store, one per-mount ref manages the chips imperatively and mirrors
// them into the hidden form field — which also carries the initial tags. Config
// (`separator`, `max`, `duplicates`) is read from plain attributes, so the ref
// stays module-scoped and SSR-safe.
const TagsInputRoot = createSimpleComponent<'div', TagsInputOwnProps>(
  'tags-input',
  'div',
  {},
  (root) => {
    const [field, hidden] = root.querySelectorAll('input');
    const sep = root.getAttribute('separator') || ',';
    const max = +(root.getAttribute('max') || Infinity);
    const dupes = root.hasAttribute('duplicates');
    const tags = hidden.value ? hidden.value.split(sep) : [];

    const update = (notify?: boolean) => {
      for (const chip of root.querySelectorAll('[k="chip"]')) chip.remove();
      tags.forEach((tag, i) => {
        const chip = document.createElement('button');
        chip.type = 'button';
        chip.tabIndex = -1;
        chip.setAttribute('k', 'chip');
        chip.textContent = tag;
        const x = chip.appendChild(document.createElement('span'));
        x.setAttribute('k', 'chip-button');
        x.setAttribute('role', 'button');
        x.setAttribute('aria-label', `Remove ${tag}`);
        x.tabIndex = 0;
        x.dataset.i = `${i}`;
        x.textContent = '×';
        root.insertBefore(chip, field);
      });
      hidden.value = tags.join(sep);
      if (notify) {
        hidden.dispatchEvent(new Event('input', {bubbles: true}));
        hidden.dispatchEvent(new Event('change', {bubbles: true}));
      }
    };

    const onKeydown = (e: KeyboardEvent) => {
      const v = field.value.trim();
      if ((e.key === 'Enter' || e.key === sep) && v) {
        e.preventDefault();
        field.value = '';
        if (tags.length < max && (dupes || !tags.includes(v))) {
          tags.push(v);
          update(true);
        }
      } else if (e.key === 'Backspace' && !field.value && tags.length) {
        tags.pop();
        update(true);
      }
    };
    const onClick = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      if (t.dataset.i) {
        tags.splice(+t.dataset.i, 1);
        update(true);
      } else if (t === root) field.focus();
    };

    field.addEventListener('keydown', onKeydown);
    root.addEventListener('click', onClick);
    update();
    return () => {
      field.removeEventListener('keydown', onKeydown);
      root.removeEventListener('click', onClick);
    };
  },
);

export function TagsInput({name, value, placeholder, ...props}: TagsInputProps) {
  return (
    <TagsInputRoot {...props}>
      <input k="tags-input-field" type="text" placeholder={placeholder} />
      <input
        k="tags-input-hidden"
        type="hidden"
        name={name}
        defaultValue={value?.join(props.separator || ',')}
      />
    </TagsInputRoot>
  );
}
