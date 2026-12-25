import {Sidebar, SidebarTrigger} from 'kinu';

export function Demo() {
  return (
    <div>
      <Sidebar aria-label="Main">
        <a href="#home">Home</a>
      </Sidebar>
      <main>
        <SidebarTrigger>Menu</SidebarTrigger>
      </main>
    </div>
  );
}
