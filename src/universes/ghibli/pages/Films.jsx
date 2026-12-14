import { useState, useEffect } from 'react'
import { getFilms } from '../service'
import Loader from '../../../components/Loader'
import ErrorMessage from '../../../components/ErrorMessage'
import FilmCard from '../components/FilmCard'
import GhibliNav from '../components/GhibliNav'

function Films() {
  const [films, setFilms] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)
  const [recherche, setRecherche] = useState('')
  const [tri, setTri] = useState('titre')

  useEffect(() => {
    let ignore = false

    async function loadFilms() {
      try {
        const data = await getFilms()
        if (!ignore) setFilms(data)
      } catch (err) {
        if (!ignore) setError(err.message)
      } finally {
        if (!ignore) setIsLoading(false)
      }
    }

    loadFilms()
    return () => { ignore = true }
  }, [])

  const terme = recherche.trim().toLowerCase()
  const visibles = films
    .filter((f) => f.title.toLowerCase().includes(terme))
    .sort((a, b) => {
      if (tri === 'annee') return Number(a.release_date) - Number(b.release_date)
      if (tri === 'note') return Number(b.rt_score) - Number(a.rt_score)
      return a.title.localeCompare(b.title)
    })

  let contenu
  if (isLoading) {
    contenu = <Loader texte="Chargement des films..." />
  } else if (error) {
    contenu = <ErrorMessage titre="Impossible de charger les films" message={error} />
  } else if (visibles.length === 0) {
    contenu = <p>Aucun film trouvé.</p>
  } else {
    contenu = (
      <div className="grille">
        {visibles.map((f) => <FilmCard key={f.id} {...f} />)}
      </div>
    )
  }

  return (
    <section>
      <h1>Studio Ghibli · Films</h1>
      <GhibliNav />
      <form className="filtres" onSubmit={(e) => e.preventDefault()}>
        <label htmlFor="titre-ghibli">Titre</label>
        <input
          id="titre-ghibli"
          type="search"
          placeholder="Totoro, Chihiro..."
          value={recherche}
          onChange={(e) => setRecherche(e.target.value)}
        />

        <label htmlFor="tri-ghibli">Trier par</label>
        <select id="tri-ghibli" value={tri} onChange={(e) => setTri(e.target.value)}>
          <option value="titre">Titre (A → Z)</option>
          <option value="annee">Année de sortie</option>
          <option value="note">Meilleure note</option>
        </select>
      </form>
      {contenu}
    </section>
  )
}

export default Films