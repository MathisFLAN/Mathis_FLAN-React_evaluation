import { NavLink } from 'react-router-dom'
import './Navbar.css'

function Navbar() {
  return (
    <nav className="navbar" aria-label="Navigation principale">
      <span className="navbar-titre">FanBase</span>
      <ul className="navbar-liens">
        <li><NavLink to="/" end>Accueil</NavLink></li>
        <li><NavLink to="/rick-and-morty/personnages">Rick and Morty</NavLink></li>
        <li><NavLink to="/disney/personnages">Disney</NavLink></li>
        <li><NavLink to="/ghibli/films">Studio Ghibli</NavLink></li>
      </ul>
    </nav>
  )
}

export default Navbar