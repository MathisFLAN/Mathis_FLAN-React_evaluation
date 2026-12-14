import { Link } from 'react-router-dom'

function FilmCard({ id, title, image, release_date, director }) {
  return (
    <article className="carte">
      <img src={image} alt={`Affiche de ${title}`} />
      <div className="carte-corps">
        <h2><Link to={`/ghibli/films/${id}`}>{title}</Link></h2>
        <p>{release_date} · {director}</p>
      </div>
    </article>
  )
}

export default FilmCard