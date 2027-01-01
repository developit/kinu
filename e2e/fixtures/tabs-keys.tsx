import {Tab, TabList} from 'kinu';

export function Demo() {
  return (
    <>
      <button type="button">Before</button>
      {(['ltr', 'rtl'] as const).map((dir) => (
        <div key={dir} dir={dir}>
          <TabList aria-label={dir}>
            <Tab aria-selected="true">One</Tab>
            <Tab aria-selected="false" disabled>
              Two
            </Tab>
            <Tab aria-selected="false">Three</Tab>
          </TabList>
          <button type="button">After {dir}</button>
        </div>
      ))}
      <TabList aria-label="second selected">
        <Tab aria-selected={false}>One</Tab>
        <Tab aria-selected>Two</Tab>
        <Tab aria-selected={false}>Three</Tab>
      </TabList>
      <button type="button">End</button>
    </>
  );
}
