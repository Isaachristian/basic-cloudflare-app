import { getSettings, saveSettings } from '../services/api.js'

class PageSettings extends HTMLElement {
  async connectedCallback() {
    this.innerHTML = '<p>Loading…</p>'
    const s = await getSettings()
    this.innerHTML = `
      <h1>Settings</h1>
      <form class="card settings">
        <label>Display name <input name="displayName" value="${s.displayName}"></label>
        <label>Timezone
          <select name="timezone">
            ${['UTC', 'America/New_York', 'America/Chicago', 'America/Los_Angeles', 'Europe/Stockholm']
              .map((tz) => `<option ${tz === s.timezone ? 'selected' : ''}>${tz}</option>`).join('')}
          </select>
        </label>
        <label class="checkbox">
          <input name="emailNotifications" type="checkbox" ${s.emailNotifications ? 'checked' : ''}>
          Email notifications
        </label>
        <div class="form-actions">
          <button type="submit">Save</button>
          <span class="saved" hidden>Saved</span>
        </div>
      </form>`

    this.querySelector('form').addEventListener('submit', async (e) => {
      e.preventDefault()
      const data = new FormData(e.target)
      await saveSettings({
        displayName: data.get('displayName'),
        timezone: data.get('timezone'),
        emailNotifications: data.has('emailNotifications'),
      })
      this.querySelector('.saved').hidden = false
    })
  }
}

customElements.define('page-settings', PageSettings)
