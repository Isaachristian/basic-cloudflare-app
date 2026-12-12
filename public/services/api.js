// Placeholder API layer: returns mock data.
// TODO: replace with fetch() calls to the worker, e.g.
//   const res = await fetch('/api/stats'); return res.json()

export async function getStats() {
  return [
    { label: 'Users', value: 128 },
    { label: 'Requests today', value: 4210 },
    { label: 'Errors', value: 3 },
  ]
}

export async function getProjects() {
  return [
    { name: 'marketing-site', status: 'live', lastDeployed: '2026-12-09' },
    { name: 'api-gateway', status: 'live', lastDeployed: '2026-12-07' },
    { name: 'image-resizer', status: 'paused', lastDeployed: '2026-11-21' },
    { name: 'docs', status: 'failed', lastDeployed: '2026-12-10' },
  ]
}

// Kept in memory only, so changes are lost on reload.
let settings = { displayName: 'Test User', timezone: 'UTC', emailNotifications: true }

export async function getSettings() {
  return { ...settings }
}

export async function saveSettings(next) {
  settings = { ...next }
}
