import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { getPersonnage } from '../service'
import Loader from '../../../components/Loader'
import ErrorMessage from '../../../components/ErrorMessage'

function PersonnageDetail() {
  const { id } = useParams()

  const [personnage, setPersonnage] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let ignore = false

    async function loadPersonnage() {
      setIsLoading(true)
      setError(null)
      try {
        const data = await getPersonnage(id)
        if (!ignore) setPersonnage(data)
      } catch (err) {
        if (!ignore) setError(err.message)
      } finally {
        if (!ignore) setIsLoading(false)
      }
    }

    loadPersonnage()
    return () => { ignore = true }
  }, [id])

  const retour = <Link to="/disney/personnages">← Tous les personnages</Link>

  if (isLoading) return <Loader texte="Chargement du personnage..." />
  if (error) return <>{retour}<ErrorMessage titre="Personnage introuvable" message={error} /></>

  return (
    <article className="detail">
      {retour}
      <h1>{personnage.name}</h1>
      {personnage.imageUrl && (
        <img src={personnage.imageUrl} alt={personnage.name} referrerPolicy="no-referrer" />
      )}

      <h2>Films</h2>
      {personnage.films.length === 0 ? (
        <p>Aucun film.</p>
      ) : (
        <ul>{personnage.films.map((f) => <li key={f}>{f}</li>)}</ul>
      )}

      <h2>Séries</h2>
      {personnage.tvShows.length === 0 ? (
        <p>Aucune série.</p>
      ) : (
        <ul>{personnage.tvShows.map((s) => <li key={s}>{s}</li>)}</ul>
      )}
    </article>
  )
}

export default PersonnageDetail