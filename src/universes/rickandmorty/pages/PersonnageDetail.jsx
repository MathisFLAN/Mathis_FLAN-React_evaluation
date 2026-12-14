import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { getPersonnage } from '../service'
import Loader from '../../../components/Loader'
import ErrorMessage from '../../../components/ErrorMessage'

function PersonnageDetail() {
  // /rick-and-morty/personnages/1 → id = "1"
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

  const retour = <Link to="/rick-and-morty/personnages">← Tous les personnages</Link>

  if (isLoading) return <Loader texte="Chargement du personnage..." />
  if (error) return <>{retour}<ErrorMessage titre="Personnage introuvable" message={error} /></>

  return (
    <article className="detail">
      {retour}
      <h1>{personnage.name}</h1>
      <img src={personnage.image} alt={personnage.name} />
      <dl>
        <dt>Statut</dt><dd>{personnage.status}</dd>
        <dt>Espèce</dt><dd>{personnage.species}</dd>
        <dt>Genre</dt><dd>{personnage.gender}</dd>
        <dt>Origine</dt><dd>{personnage.origin.name}</dd>
        <dt>Dernière position connue</dt><dd>{personnage.location.name}</dd>
        <dt>Nombre d'épisodes</dt><dd>{personnage.episode.length}</dd>
      </dl>
    </article>
  )
}

export default PersonnageDetail