import { useState, useEffect } from 'react'
import { getPersonnages } from '../service'
import Loader from '../../../components/Loader'
import ErrorMessage from '../../../components/ErrorMessage'
import Pagination from '../../../components/Pagination'
import PersonnageCard from '../components/PersonnageCard'

function Personnages() {
  const [personnages, setPersonnages] = useState([])
  const [totalPages, setTotalPages] = useState(0)
  const [page, setPage] = useState(1)
  const [nom, setNom] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)

  function handleNomChange(e) { setNom(e.target.value); setPage(1) }

  useEffect(() => {
    let ignore = false

    async function loadPersonnages() {
      setIsLoading(true)
      setError(null)
      try {
        const data = await getPersonnages(page, nom.trim())
        if (!ignore) {
          setPersonnages(data.personnages)
          setTotalPages(data.totalPages)
        }
      } catch (err) {
        if (!ignore) setError(err.message)
      } finally {
        if (!ignore) setIsLoading(false)
      }
    }

    loadPersonnages()
    return () => { ignore = true }
  }, [page, nom])

  let contenu
  if (isLoading) {
    contenu = <Loader texte="Chargement des personnages..." />
  } else if (error) {
    contenu = <ErrorMessage titre="Impossible de charger les personnages" message={error} />
  } else if (personnages.length === 0) {
    contenu = <p>Aucun personnage trouvé.</p>
  } else {
    contenu = (
      <div className="grille">
        {personnages.map((p) => <PersonnageCard key={p._id} {...p} />)}
      </div>
    )
  }

  return (
    <section>
      <h1>Disney · Personnages</h1>
      <form className="filtres" onSubmit={(e) => e.preventDefault()}>
        <label htmlFor="nom-disney">Nom</label>
        <input
          id="nom-disney"
          type="search"
          placeholder="Mickey, Elsa..."
          value={nom}
          onChange={handleNomChange}
        />
      </form>
      {contenu}
      <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
    </section>
  )
}

export default Personnages