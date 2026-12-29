import {Tree, TreeGroup, TreeGroupItems, TreeGroupLabel, TreeItem} from 'kinu';

export function Demo() {
  return (
    <Tree style={{maxWidth: '20rem'}}>
      <TreeGroup open>
        <TreeGroupLabel>src</TreeGroupLabel>
        <TreeGroupItems>
          <TreeItem>index.ts</TreeItem>
          <TreeGroup open>
            <TreeGroupLabel>components</TreeGroupLabel>
            <TreeGroupItems>
              <TreeItem>button.tsx</TreeItem>
              <TreeItem>dialog.tsx</TreeItem>
            </TreeGroupItems>
          </TreeGroup>
          <TreeGroup>
            <TreeGroupLabel>lib</TreeGroupLabel>
            <TreeGroupItems>
              <TreeItem>commands.ts</TreeItem>
            </TreeGroupItems>
          </TreeGroup>
        </TreeGroupItems>
      </TreeGroup>
    </Tree>
  );
}

export const code = `<Tree>...</Tree>`;

export default {Demo, code};
