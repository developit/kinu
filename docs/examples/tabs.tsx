import {Tab, TabList, TabPanel} from 'kinu';
import {useState} from 'preact/hooks';

export function Demo() {
  const [tab, setTab] = useState<'first' | 'second'>('first');
  return (
    <div>
      <TabList>
        <Tab aria-selected={tab === 'first'} onClick={() => setTab('first')}>
          First
        </Tab>
        <Tab aria-selected={tab === 'second'} onClick={() => setTab('second')}>
          Second
        </Tab>
      </TabList>
      {tab === 'first' && <TabPanel aria-label="First">Content for first tab.</TabPanel>}
      {tab === 'second' && <TabPanel aria-label="Second">Second tab panel.</TabPanel>}
    </div>
  );
}

export const code = `<TabList>
  <Tab aria-selected={tab === 'first'} onClick={() => setTab('first')}>First</Tab>
  <Tab aria-selected={tab === 'second'} onClick={() => setTab('second')}>Second</Tab>
</TabList>
<TabPanel aria-label="First">Content for first tab.</TabPanel>`;

export default {Demo, code};
