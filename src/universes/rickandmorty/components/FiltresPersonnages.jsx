// Formulaire contrôlé : les valeurs viennent du parent, chaque changement lui est renvoyé
function FiltresPersonnages({ nom, statut, onNomChange, onStatutChange }) {
  return (
    <form className="filtres" onSubmit={(e) => e.preventDefault()}>
      <label htmlFor="nom">Nom</label>
      <input
        id="nom"
        type="search"
        placeholder="Rick, Morty..."
        value={nom}
        onChange={(e) => onNomChange(e.target.value)}
      />

      <label htmlFor="statut">Statut</label>
      <select id="statut" value={statut} onChange={(e) => onStatutChange(e.target.value)}>
        <option value="">Tous</option>
        <option value="alive">Vivant</option>
        <option value="dead">Mort</option>
        <option value="unknown">Inconnu</option>
      </select>
    </form>
  )
}

export default FiltresPersonnages