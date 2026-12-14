const API_URL = 'https://ghibliapi.vercel.app'

export async function getFilms() {
  const response = await fetch(`${API_URL}/films`)
  if (!response.ok) throw new Error(`Le serveur a répondu ${response.status}`)
  return response.json()
}

export async function getFilm(id) {
  const response = await fetch(`${API_URL}/films/${id}`)
  if (response.status === 404) throw new Error(`Aucun film avec l'identifiant ${id}`)
  if (!response.ok) throw new Error(`Le serveur a répondu ${response.status}`)
  return response.json()
}

export async function getPersonnages() {
  const response = await fetch(`${API_URL}/people`)
  if (!response.ok) throw new Error(`Le serveur a répondu ${response.status}`)
  return response.json()
}

export async function getLieux() {
  const response = await fetch(`${API_URL}/locations`)
  if (!response.ok) throw new Error(`Le serveur a répondu ${response.status}`)
  return response.json()
}