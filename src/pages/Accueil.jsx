import { Link } from 'react-router-dom'

function Accueil() {
  return (
    <section>
      <h1>Bienvenue sur FanBase</h1>
      <p>Explore les personnages, lieux et épisodes de tes univers préférés.</p>
      <Link to="/rick-and-morty/personnages">Voir les personnages de Rick and Morty →</Link>
    </section>
  )
}

export default Accueil