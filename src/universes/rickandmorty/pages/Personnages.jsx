import { useState, useEffect } from 'react'
import { getPersonnages } from '../service'
import Loader from '../../../components/Loader'
import ErrorMessage from '../../../components/ErrorMessage'
import Pagination from '../../../components/Pagination'
import PersonnageCard from '../components/PersonnageCard'
import FiltresPersonnages from '../components/FiltresPersonnages'

function Personnages() {
  const [personnages, setPersonnages] = useState([])
  const [totalPages, setTotalPages] = useState(0)
  const [page, setPage] = useState(1)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)
  const [nom, setNom] = useState('')
  const [statut, setStatut] = useState('')

function handleNomChange(valeur) { setNom(valeur); setPage(1) }
function handleStatutChange(valeur) { setStatut(valeur); setPage(1) }

  useEffect(() => {
    let ignore = false

    async function loadPersonnages() {
      setIsLoading(true)
      setError(null)
      try {
        const data = await getPersonnages(page, { name: nom.trim(), status: statut })
        if (!ignore) {
          setPersonnages(data.results)
          setTotalPages(data.info.pages)
        }
      } catch (err) {
        if (!ignore) setError(err.message)
      } finally {
        if (!ignore) setIsLoading(false)
      }
    }

    loadPersonnages()
    return () => { ignore = true }
  }, [page, nom, statut])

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
        {personnages.map((p) => <PersonnageCard key={p.id} {...p} />)}
      </div>
    )
  }

  return (
    <section>
      <h1>Rick and Morty · Personnages</h1>
      <FiltresPersonnages
        nom={nom}
        statut={statut}
        onNomChange={handleNomChange}
        onStatutChange={handleStatutChange}
      />
      {contenu}
      <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
    </section>
  )
}

export default Personnages