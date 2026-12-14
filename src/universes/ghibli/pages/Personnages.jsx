import { useState, useEffect } from 'react'
import { getPersonnages } from '../service'
import Loader from '../../../components/Loader'
import ErrorMessage from '../../../components/ErrorMessage'
import GhibliNav from '../components/GhibliNav'

function Personnages() {
  const [personnages, setPersonnages] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let ignore = false

    async function loadPersonnages() {
      try {
        const data = await getPersonnages()
        if (!ignore) setPersonnages(data)
      } catch (err) {
        if (!ignore) setError(err.message)
      } finally {
        if (!ignore) setIsLoading(false)
      }
    }

    loadPersonnages()
    return () => { ignore = true }
  }, [])

  let contenu
  if (isLoading) {
    contenu = <Loader texte="Chargement des personnages..." />
  } else if (error) {
    contenu = <ErrorMessage titre="Impossible de charger les personnages" message={error} />
  } else {
    contenu = (
      <ul className="liste-simple">
        {personnages.map((p) => (
          <li key={p.id}>
            <strong>{p.name}</strong> · {p.gender} · Âge : {p.age || 'inconnu'}
          </li>
        ))}
      </ul>
    )
  }

  return (
    <section>
      <h1>Studio Ghibli · Personnages</h1>
      <GhibliNav />
      {contenu}
    </section>
  )
}

export default Personnages