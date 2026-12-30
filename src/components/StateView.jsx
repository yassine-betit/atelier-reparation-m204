export default function StateView({ status, error, isEmpty, emptyText, onRetry, children }) {
  if (status === "loading") {
    return (
      <div className="text-center py-5">
        <div className="spinner-border text-primary" role="status" />
        <p className="mt-2 text-muted">Chargement des données...</p>
      </div>
    );
  }

  if (status === "failed") {
    return (
      <div className="alert alert-danger d-flex justify-content-between align-items-center my-4">
        <div>
          <strong>Erreur :</strong> {error || "Impossible de contacter le serveur."}
        </div>
        {onRetry && (
          <button className="btn btn-sm btn-outline-danger" onClick={onRetry}>
            Réessayer
          </button>
        )}
      </div>
    );
  }

  if (isEmpty) {
    return (
      <div className="alert alert-secondary text-center my-4">
        {emptyText || "Aucune donnée à afficher."}
      </div>
    );
  }

  return children;
}
