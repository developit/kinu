import {Tab, TabList} from 'kinu';

export function Demo() {
  return (
    <>
      {(['ltr', 'rtl'] as const).map((dir) => (
        <div key={dir} dir={dir}>
          <TabList aria-label={dir}>
            <Tab aria-selected="true">One</Tab>
            <Tab aria-selected="false" disabled>
              Two
            </Tab>
            <Tab aria-selected="false">Three</Tab>
          </TabList>
        </div>
      ))}
    </>
  );
}
