import { Link } from 'react-router-dom'
import './PersonnageCard.css'

function PersonnageCard({ _id, name, imageUrl, films }) {
  return (
    <article className="carte">
      {imageUrl && <img src={imageUrl} alt={name} referrerPolicy="no-referrer" />}
      <div className="carte-corps">
        <h2><Link to={`/disney/personnages/${_id}`}>{name}</Link></h2>
        <p>{films.length} {films.length > 1 ? 'films' : 'film'}</p>
      </div>
    </article>
  )
}

export default PersonnageCard