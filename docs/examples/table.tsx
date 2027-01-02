import {Checkbox, Label, Table} from 'kinu';
import {useState} from 'preact/hooks';

const photos = [
  {name: 'harbour.jpg', owner: 'Ada', size: 3024, views: 318, added: 'November 2'},
  {name: 'picnic.jpg', owner: 'Lin', size: 4032, views: 96, added: 'November 9'},
  {name: 'roof.jpg', owner: 'Ada', size: 3024, views: 41, added: 'December 1'},
  {name: 'tram.jpg', owner: 'Sam', size: 2268, views: 577, added: 'December 20'},
];

function Photos() {
  const [picked, setPicked] = useState(['picnic.jpg']);
  const [down, setDown] = useState(true);
  const rows = [...photos].sort((a, b) => (down ? b.views - a.views : a.views - b.views));
  return (
    <div role="region" aria-label="Photos" tabIndex={0} style={{overflowX: 'auto', maxWidth: '26rem'}}>
      <Table pinned selectable style={{minWidth: '36rem'}}>
        <thead>
          <tr>
            <th scope="col">Photo</th>
            <th scope="col">Owner</th>
            <th scope="col">Width</th>
            <th scope="col" aria-sort={down ? 'descending' : 'ascending'}>
              <button onClick={() => setDown(!down)}>Views</button>
            </th>
            <th scope="col">Added</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(({name, owner, size, views, added}) => (
            <tr key={name}>
              <td>
                <Label style={{display: 'flex', gap: '0.5rem', alignItems: 'center'}}>
                  <Checkbox
                    checked={picked.includes(name)}
                    onChange={() =>
                      setPicked(picked.includes(name) ? picked.filter((p) => p !== name) : [...picked, name])
                    }
                  />
                  {name}
                </Label>
              </td>
              <td>{owner}</td>
              <td>{size}</td>
              <td>{views}</td>
              <td>{added}</td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  );
}

export function Demo() {
  return (
    <div style={{display: 'flex', flexDirection: 'column', gap: '1.5rem'}}>
      <Table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>John Doe</td>
            <td>john@example.com</td>
            <td>Admin</td>
          </tr>
          <tr>
            <td>Jane Smith</td>
            <td>jane@example.com</td>
            <td>User</td>
          </tr>
        </tbody>
      </Table>

      <div
        role="region"
        aria-label="Users"
        tabIndex={0}
        style={{maxHeight: '12rem', overflow: 'auto'}}
      >
        <Table sticky>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
            </tr>
          </thead>
          <tbody>
            {Array.from({length: 12}, (_, i) => (
              <tr key={i}>
                <td>User {i + 1}</td>
                <td>user{i + 1}@example.com</td>
                <td>{i % 3 === 0 ? 'Admin' : 'User'}</td>
              </tr>
            ))}
          </tbody>
        </Table>
      </div>

      <Photos />
    </div>
  );
}

export const code = `<Table>...</Table>

<div role="region" aria-label="Users" tabIndex={0} style={{maxHeight: '12rem', overflow: 'auto'}}>
  <Table sticky>
    <thead>...</thead>
    <tbody>...</tbody>
  </Table>
</div>

<div role="region" aria-label="Photos" tabIndex={0} style={{overflowX: 'auto'}}>
  <Table pinned selectable>
    <thead>
      <tr>
        <th>Photo</th>
        <th aria-sort="descending"><button onClick={sort}>Views</button></th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><Label><Checkbox /> harbour.jpg</Label></td>
        <td>318</td>
      </tr>
    </tbody>
  </Table>
</div>`;

export default {Demo, code};
