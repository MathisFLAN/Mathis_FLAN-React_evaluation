// Le titre est une prop : le composant sert pour tous les univers
function ErrorMessage({ titre = 'Une erreur est survenue', message }) {
  return (
    <div className="erreur" role="alert">
      <strong>{titre}</strong>
      <p>{message}</p>
    </div>
  )
}

export default ErrorMessage