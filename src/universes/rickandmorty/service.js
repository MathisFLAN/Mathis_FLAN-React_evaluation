const API_URL = 'https://rickandmortyapi.com/api'

export async function getPersonnages(page = 1, filtres = {}) {
  const params = new URLSearchParams({ page })
  if (filtres.name) params.set('name', filtres.name)
  if (filtres.status) params.set('status', filtres.status)

  const response = await fetch(`${API_URL}/character?${params}`)
  if (response.status === 404) return { info: { pages: 0 }, results: [] }
  if (!response.ok) throw new Error(`Le serveur a répondu ${response.status}`)
  return response.json()
}

export async function getPersonnage(id) {
  const response = await fetch(`${API_URL}/character/${id}`)
  if (response.status === 404) throw new Error(`Aucun personnage avec l'identifiant ${id}`)
  if (!response.ok) throw new Error(`Le serveur a répondu ${response.status}`)
  return response.json()
}