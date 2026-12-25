import {Sidebar, SidebarTrigger} from 'kinu';

export function Demo() {
  return (
    // `contain` keeps the fixed desktop sidebar inside this frame. On phones it
    // opens as a modal over the page.
    <div
      style={{
        contain: 'strict',
        height: '20rem',
        border: '1px solid hsl(var(--k-border))',
        borderRadius: 'var(--k-radius)',
      }}
    >
      <Sidebar id="sidebar-demo" aria-label="Project" style={{height: '100%'}}>
        <div>
          <h3>Navigation</h3>
          <nav>
            <a href="#dashboard" aria-current="page">Dashboard</a>
            <a href="#analytics">Analytics</a>
            <a href="#team">Team</a>
          </nav>
          <h3>Resources</h3>
          <nav>
            <a href="#guides">Guides</a>
            <a href="#support">Support</a>
          </nav>
        </div>
      </Sidebar>
      <div>
        <div style={{padding: '1rem'}}>
          <SidebarTrigger class="demo-sidebar-trigger" commandFor="sidebar-demo" aria-label="Toggle sidebar">
            ☰
          </SidebarTrigger>
        </div>
      </div>
    </div>
  );
}

export const code = `<Sidebar id="app-sidebar">
  <nav>
    <a href="/" aria-current="page">Dashboard</a>
    <a href="/team">Team</a>
  </nav>
</Sidebar>
<SidebarTrigger commandFor="app-sidebar">Toggle sidebar</SidebarTrigger>`;

export default {Demo, code};
