import { Link } from 'react-router-dom'
import './PersonnageCard.css'

function PersonnageCard({ id, name, image, status, species }) {
  return (
    <article className="carte">
      <img src={image} alt={name} />
      <div className="carte-corps">
        <h2><Link to={`/rick-and-morty/personnages/${id}`}>{name}</Link></h2>
        <p>{species} · {status}</p>
      </div>
    </article>
  )
}

export default PersonnageCard