import { logout, getUser } from '../services/auth.js'

class AppHeader extends HTMLElement {
  connectedCallback() {
    const user = getUser()
    this.innerHTML = `
      <header class="header">
        <span class="brand">Basic Cloudflare App</span>
        <span class="spacer"></span>
        <span class="user">${user?.email ?? ''}</span>
        <button class="logout">Log out</button>
      </header>`

    this.querySelector('.logout').addEventListener('click', () => {
      logout()
      location.hash = '#/login'
    })
  }
}

customElements.define('app-header', AppHeader)
