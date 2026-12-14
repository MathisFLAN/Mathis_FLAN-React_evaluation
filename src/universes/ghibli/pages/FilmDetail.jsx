import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { getFilm } from '../service'
import Loader from '../../../components/Loader'
import ErrorMessage from '../../../components/ErrorMessage'

function FilmDetail() {
  const { id } = useParams()

  const [film, setFilm] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let ignore = false

    async function loadFilm() {
      setIsLoading(true)
      setError(null)
      try {
        const data = await getFilm(id)
        if (!ignore) setFilm(data)
      } catch (err) {
        if (!ignore) setError(err.message)
      } finally {
        if (!ignore) setIsLoading(false)
      }
    }

    loadFilm()
    return () => { ignore = true }
  }, [id])

  const retour = <Link to="/ghibli/films">← Tous les films</Link>

  if (isLoading) return <Loader texte="Chargement du film..." />
  if (error) return <>{retour}<ErrorMessage titre="Film introuvable" message={error} /></>

  return (
    <article className="detail">
      {retour}
      <h1>{film.title}</h1>
      <p><em>{film.original_title} ({film.original_title_romanised})</em></p>
      <img src={film.movie_banner} alt={`Bannière de ${film.title}`} />
      <p>{film.description}</p>
      <dl>
        <dt>Réalisateur</dt><dd>{film.director}</dd>
        <dt>Producteur</dt><dd>{film.producer}</dd>
        <dt>Année de sortie</dt><dd>{film.release_date}</dd>
        <dt>Durée</dt><dd>{film.running_time} min</dd>
        <dt>Note Rotten Tomatoes</dt><dd>{film.rt_score} / 100</dd>
      </dl>
    </article>
  )
}

export default FilmDetail