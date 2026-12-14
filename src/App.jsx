import { Routes, Route } from 'react-router-dom'
import './App.css'
import Navbar from './components/Navbar'
import Accueil from './pages/Accueil'
import NotFound from './pages/notFound'
import Personnages from './universes/rickandmorty/pages/Personnages'
import PersonnageDetail from './universes/rickandmorty/pages/PersonnageDetail'

function App() {
  return (
    <>
      <Navbar />
      <main className="contenu">
        <Routes>
          <Route path="/" element={<Accueil />} />
          <Route path="/rick-and-morty/personnages" element={<Personnages />} />
          <Route path="/rick-and-morty/personnages/:id" element={<PersonnageDetail />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </>
  )
}

export default App