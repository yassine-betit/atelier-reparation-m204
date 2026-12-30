import { Link, useParams } from "react-router-dom";
import { useSelector } from "react-redux";

export default function InterventionDetailPage() {
  const { id } = useParams();
  const item = useSelector((state) =>
    state.interventions.items.find((i) => String(i.id) === String(id))
  );

  if (!item) {
    return (
      <div className="alert alert-warning">
        Intervention #{id} introuvable. <Link to="/interventions">Retour</Link>
      </div>
    );
  }

  return (
    <div className="card shadow-sm p-4">
      <h3>{item.code} — {item.deviceName}</h3>
      <p><strong>Client :</strong> {item.clientName}</p>
      <p><strong>Statut :</strong> {item.status}</p>
      <p><strong>Priorité :</strong> {item.priority}</p>
      <p><strong>Coût :</strong> {item.totalCost} DH</p>
      <p><strong>Diagnostic :</strong> {item.diagnostic}</p>
      <Link className="btn btn-secondary mt-2" to="/interventions">Retour à la liste</Link>
    </div>
  );
}
