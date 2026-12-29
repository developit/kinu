import {Pagination} from 'kinu';

export function Demo() {
  return (
    <Pagination aria-label="Pagination">
      <ul>
        <li>
          <button type="button" aria-current="page">1</button>
        </li>
        <li>
          <button type="button">2</button>
        </li>
        <li>
          <button type="button">3</button>
        </li>
      </ul>
    </Pagination>
  );
}

export const code = `<Pagination>...</Pagination>`;

export default {Demo, code};
