import {Breadcrumb} from 'kinu';

export function Demo() {
  return (
    <Breadcrumb aria-label="Breadcrumb">
      <ol>
        <li>
          <a href="/">Home</a>
        </li>
        <li>
          <a href="/docs">Docs</a>
        </li>
        <li aria-current="page">Current</li>
      </ol>
    </Breadcrumb>
  );
}

export const code = `<Breadcrumb>...</Breadcrumb>`;

export default {Demo, code};
