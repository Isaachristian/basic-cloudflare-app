// Placeholder auth: stores a fake user in sessionStorage.
// TODO: replace with real calls to the worker (e.g. POST /api/login).

const KEY = 'user'

export async function login(email, _password) {
  sessionStorage.setItem(KEY, JSON.stringify({ email }))
}

export function logout() {
  sessionStorage.removeItem(KEY)
}

export function getUser() {
  const raw = sessionStorage.getItem(KEY)
  return raw ? JSON.parse(raw) : null
}

export function isLoggedIn() {
  return getUser() !== null
}
