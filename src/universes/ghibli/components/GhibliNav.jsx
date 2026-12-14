import { NavLink } from 'react-router-dom'

function GhibliNav() {
  return (
    <nav className="sous-nav" aria-label="Studio Ghibli">
      <NavLink to="/ghibli/films">Films</NavLink>
      <NavLink to="/ghibli/personnages">Personnages</NavLink>
      <NavLink to="/ghibli/lieux">Lieux</NavLink>
    </nav>
  )
}

export default GhibliNav