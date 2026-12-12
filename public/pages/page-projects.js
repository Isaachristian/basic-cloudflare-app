import { getProjects } from '../services/api.js'

class PageProjects extends HTMLElement {
  async connectedCallback() {
    this.innerHTML = '<p>Loading…</p>'
    const projects = await getProjects()
    this.innerHTML = `
      <div class="page-header">
        <h1>Projects</h1>
        <button class="new-project">New project</button>
      </div>
      <div class="card table-card">
        <table class="table">
          <thead>
            <tr><th>Name</th><th>Status</th><th>Last deployed</th></tr>
          </thead>
          <tbody>
            ${projects.map((p) => `
              <tr>
                <td>${p.name}</td>
                <td><span class="badge badge-${p.status}">${p.status}</span></td>
                <td>${p.lastDeployed}</td>
              </tr>`).join('')}
          </tbody>
        </table>
      </div>`

    // TODO: open a create-project form once the API exists.
    this.querySelector('.new-project').addEventListener('click', () => {
      alert('Not implemented yet')
    })
  }
}

customElements.define('page-projects', PageProjects)
