import {
  Button,
  Chip,
  Item,
  Menubar,
  MenubarItem,
  Sidebar,
  SidebarTrigger,
  Tab,
  TabList,
  Toggle,
  Tree,
  TreeItem,
} from 'kinu';
import {useState} from 'preact/hooks';

export function Demo() {
  const [submits, setSubmits] = useState(0);
  return (
    <form
      data-submits={submits}
      onSubmit={(e) => {
        e.preventDefault();
        setSubmits(submits + 1);
      }}
    >
      <Sidebar hidden />
      <main>
        <Button>Button</Button>
        <Chip>Chip</Chip>
        <Item>Item</Item>
        <Menubar>
          <MenubarItem>MenubarItem</MenubarItem>
        </Menubar>
        <TabList>
          <Tab>Tab</Tab>
        </TabList>
        <Toggle>Toggle</Toggle>
        <Tree>
          <TreeItem>TreeItem</TreeItem>
        </Tree>
        <SidebarTrigger>SidebarTrigger</SidebarTrigger>
      </main>
    </form>
  );
}
