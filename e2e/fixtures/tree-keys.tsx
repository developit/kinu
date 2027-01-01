import {Input, Tree, TreeGroup, TreeGroupItems, TreeGroupLabel, TreeItem} from 'kinu';

export function Demo() {
  return (
    <>
      {(['ltr', 'rtl'] as const).map((dir) => (
        <Tree key={dir} dir={dir} aria-label={dir}>
          <TreeGroup open>
            <TreeGroupLabel>src</TreeGroupLabel>
            <TreeGroupItems>
              <TreeItem>index</TreeItem>
              <TreeGroup>
                <TreeGroupLabel>lib</TreeGroupLabel>
                <TreeGroupItems>
                  <TreeItem>commands</TreeItem>
                </TreeGroupItems>
              </TreeGroup>
              <TreeItem disabled>locked</TreeItem>
              <Input aria-label="Rename" defaultValue="ab" />
              <TreeItem>types</TreeItem>
            </TreeGroupItems>
          </TreeGroup>
        </Tree>
      ))}
      <details open>
        <summary>Around the tree</summary>
        <Tree>
          <TreeItem>alone</TreeItem>
        </Tree>
      </details>
    </>
  );
}
