import { useState, useEffect } from 'react'
import { getLieux } from '../service'
import Loader from '../../../components/Loader'
import ErrorMessage from '../../../components/ErrorMessage'
import GhibliNav from '../components/GhibliNav'

function Lieux() {
  const [lieux, setLieux] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let ignore = false

    async function loadLieux() {
      try {
        const data = await getLieux()
        if (!ignore) setLieux(data)
      } catch (err) {
        if (!ignore) setError(err.message)
      } finally {
        if (!ignore) setIsLoading(false)
      }
    }

    loadLieux()
    return () => { ignore = true }
  }, [])

  let contenu
  if (isLoading) {
    contenu = <Loader texte="Chargement des lieux..." />
  } else if (error) {
    contenu = <ErrorMessage titre="Impossible de charger les lieux" message={error} />
  } else {
    contenu = (
      <ul className="liste-simple">
        {lieux.map((l) => (
          <li key={l.id}>
            <strong>{l.name}</strong> · Climat : {l.climate} · Terrain : {l.terrain}
          </li>
        ))}
      </ul>
    )
  }

  return (
    <section>
      <h1>Studio Ghibli · Lieux</h1>
      <GhibliNav />
      {contenu}
    </section>
  )
}

export default Lieux