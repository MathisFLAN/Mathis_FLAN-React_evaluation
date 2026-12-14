const API_URL = 'https://api.disneyapi.dev'

export async function getPersonnages(page = 1, nom = '') {
  const params = new URLSearchParams({ page, pageSize: 20 })
  if (nom) params.set('name', nom)

  const response = await fetch(`${API_URL}/character?${params}`)
  if (!response.ok) throw new Error(`Le serveur a répondu ${response.status}`)
  const json = await response.json()

  // Avec un seul résultat, l'API peut renvoyer un objet au lieu d'un tableau
  const personnages = Array.isArray(json.data) ? json.data : [json.data]
  return { personnages, totalPages: json.info.totalPages }
}

export async function getPersonnage(id) {
  const response = await fetch(`${API_URL}/character/${id}`)
  if (!response.ok) throw new Error(`Le serveur a répondu ${response.status}`)
  const json = await response.json()

  // Cette API ne répond pas 404 : un id inexistant renvoie data = []
  if (!json.data || Array.isArray(json.data)) {
    throw new Error(`Aucun personnage avec l'identifiant ${id}`)
  }
  return json.data
}