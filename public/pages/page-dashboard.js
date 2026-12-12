import { getStats } from '../services/api.js'

class PageDashboard extends HTMLElement {
	async connectedCallback() {
		this.innerHTML = '<p>Loading…</p>'
		const stats = await getStats()
		await new Promise((res) => setTimeout(() => res(), 1000))
		this.innerHTML = `
      <h1>Dashboard</h1>
      <div class="stats">
        ${stats.map((s) => `
          <div class="card stat">
            <div class="stat-label">${s.label}</div>
            <div class="stat-value">${s.value}</div>
          </div>`).join('')}
      </div>`
	}
}

customElements.define('page-dashboard', PageDashboard)
