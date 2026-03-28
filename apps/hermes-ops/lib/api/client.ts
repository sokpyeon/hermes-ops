const BASE = '' // same origin

export async function fetchFeed(params?: Record<string, string>) {
  const qs = params ? '?' + new URLSearchParams(params).toString() : ''
  const res = await fetch(`${BASE}/api/feed${qs}`)
  return res.json()
}

export async function fetchQueue() {
  const res = await fetch(`${BASE}/api/queue`)
  return res.json()
}

export async function fetchThesis(id: string) {
  const res = await fetch(`${BASE}/api/thesis/${id}`)
  return res.json()
}

export async function fetchAlerts() {
  const res = await fetch(`${BASE}/api/alerts`)
  return res.json()
}

export async function fetchExposure() {
  const res = await fetch(`${BASE}/api/exposure`)
  return res.json()
}

export async function fetchSignals() {
  const res = await fetch(`${BASE}/api/signals`)
  return res.json()
}

export async function fetchAdmin() {
  const res = await fetch(`${BASE}/api/admin`)
  return res.json()
}
