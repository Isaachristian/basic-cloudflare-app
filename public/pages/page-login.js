import { login } from '../services/auth.js'

class PageLogin extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <form class="login card">
        <h1>Sign in</h1>
        <label>Email <input name="email" type="email" required></label>
        <label>Password <input name="password" type="password" required></label>
        <button type="submit">Sign in</button>
      </form>`

    this.querySelector('form').addEventListener('submit', async (e) => {
      e.preventDefault()
      const data = new FormData(e.target)
      await login(data.get('email'), data.get('password'))
      location.hash = '#/dashboard'
    })
  }
}

customElements.define('page-login', PageLogin)
