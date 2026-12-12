import { isLoggedIn } from './services/auth.js'

// Hash-based routing (#/login, #/dashboard, ...) so the server never needs to
// know about client routes. Every page except login sits inside the layout.
const pages = {
  '/dashboard': '<page-dashboard></page-dashboard>',
  '/projects': '<page-projects></page-projects>',
  '/settings': '<page-settings></page-settings>',
}

const layout = (page) => `
  <div class="layout">
    <app-header></app-header>
    <app-sidebar></app-sidebar>
    <main class="content">${page}</main>
  </div>`

class AppRouter extends HTMLElement {
  connectedCallback() {
    this.onHashChange = () => this.render()
    window.addEventListener('hashchange', this.onHashChange)
    this.render()
  }

  disconnectedCallback() {
    window.removeEventListener('hashchange', this.onHashChange)
  }

  render() {
    let path = location.hash.slice(1) || '/dashboard'
    if (path !== '/login' && !pages[path]) path = '/dashboard'
    if (path !== '/login' && !isLoggedIn()) path = '/login'

    if (location.hash !== `#${path}`) {
      location.replace(`#${path}`) // triggers hashchange → render again
      return
    }
    this.innerHTML = path === '/login' ? '<page-login></page-login>' : layout(pages[path])
  }
}

customElements.define('app-router', AppRouter)
