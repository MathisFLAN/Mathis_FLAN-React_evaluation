import { Routes, Route } from 'react-router-dom'
import './App.css'
import Navbar from './components/Navbar'
import Accueil from './pages/Accueil'
import NotFound from './pages/NotFound'
import Personnages from './universes/rickandmorty/pages/Personnages'
import PersonnageDetail from './universes/rickandmorty/pages/PersonnageDetail'
import DisneyPersonnages from './universes/disney/pages/Personnages'
import DisneyPersonnageDetail from './universes/disney/pages/PersonnageDetail'
import GhibliFilms from './universes/ghibli/pages/Films'
import GhibliFilmDetail from './universes/ghibli/pages/FilmDetail'
import GhibliPersonnages from './universes/ghibli/pages/Personnages'
import GhibliLieux from './universes/ghibli/pages/Lieux'

function App() {
  return (
    <>
      <Navbar />
      <main className="contenu">
        <Routes>
          <Route path="/" element={<Accueil />} />
          <Route path="/rick-and-morty/personnages" element={<Personnages />} />
          <Route path="/rick-and-morty/personnages/:id" element={<PersonnageDetail />} />
          <Route path="/disney/personnages" element={<DisneyPersonnages />} />
          <Route path="/disney/personnages/:id" element={<DisneyPersonnageDetail />} />
          <Route path="/ghibli/films" element={<GhibliFilms />} />
          <Route path="/ghibli/films/:id" element={<GhibliFilmDetail />} />
          <Route path="/ghibli/personnages" element={<GhibliPersonnages />} />
          <Route path="/ghibli/lieux" element={<GhibliLieux />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </>
  )
}

export default App