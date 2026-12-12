const links = [
  { href: '#/dashboard', label: 'Dashboard' },
  { href: '#/projects', label: 'Projects' },
  { href: '#/settings', label: 'Settings' },
]

// The router re-renders the layout on every route change, so the active link
// only needs to be worked out once per render.
class AppSidebar extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <nav class="sidebar">
        ${links.map(({ href, label }) => `
          <a href="${href}" class="${location.hash === href ? 'active' : ''}">${label}</a>`).join('')}
      </nav>`
  }
}

customElements.define('app-sidebar', AppSidebar)
