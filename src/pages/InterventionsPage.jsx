import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { createIntervention, deleteIntervention, fetchInterventions } from "../features/interventions/interventionsSlice";
import { selectFilteredInterventions, selectInterventionsState } from "../features/interventions/interventionsSelectors";
import { useUrlFilters } from "../hooks/useUrlFilters";
import { useAsyncStatus } from "../hooks/useAsyncStatus";
import StateView from "../components/StateView";

export default function InterventionsPage() {
  const dispatch = useDispatch();
  const { filters, setFilter } = useUrlFilters();
  const { status, error } = useAsyncStatus(selectInterventionsState);
  const items = useSelector((state) => selectFilteredInterventions(state, filters));
  const [msg, setMsg] = useState(null);

  useEffect(() => {
    dispatch(fetchInterventions());
  }, [dispatch]);

  const handleDelete = async (id) => {
    const res = await dispatch(deleteIntervention(id));
    if (res.meta.requestStatus === "rejected") setMsg(res.payload);
    else setMsg(null);
  };

  const handleQuickAdd = async () => {
    const res = await dispatch(
      createIntervention({
        code: `INT-${Math.floor(100 + Math.random() * 900)}`,
        deviceName: "Appareil Test",
        clientName: "Client Démo",
        status: "EN_COURS",
        priority: "NORMALE",
        totalCost: 300,
        diagnostic: "Diagnostic initial en cours",
      })
    );
    if (res.meta.requestStatus === "rejected") setMsg(res.payload);
    else setMsg(null);
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2>Interventions</h2>
        <button className="btn btn-primary" onClick={handleQuickAdd}>+ Nouvelle intervention</button>
      </div>
      {msg && <div className="alert alert-warning">{msg}</div>}
      <div className="row g-2 mb-3">
        <div className="col-md-4">
          <input
            className="form-control"
            placeholder="Rechercher..."
            value={filters.q}
            onChange={(e) => setFilter("q", e.target.value)}
          />
        </div>
        <div className="col-md-4">
          <select className="form-select" value={filters.status} onChange={(e) => setFilter("status", e.target.value)}>
            <option value="ALL">Tous statuts</option>
            <option value="EN_COURS">En cours</option>
            <option value="TERMINEE">Terminée</option>
          </select>
        </div>
        <div className="col-md-4">
          <select className="form-select" value={filters.priority} onChange={(e) => setFilter("priority", e.target.value)}>
            <option value="ALL">Toutes priorités</option>
            <option value="HAUTE">Haute</option>
            <option value="NORMALE">Normale</option>
          </select>
        </div>
      </div>
      <StateView
        status={status}
        error={error}
        isEmpty={status === "succeeded" && items.length === 0}
        emptyText="Aucune intervention ne correspond aux filtres."
        onRetry={() => dispatch(fetchInterventions())}
      >
        <table className="table table-striped bg-white shadow-sm">
          <thead>
            <tr>
              <th>Code</th>
              <th>Appareil</th>
              <th>Client</th>
              <th>Statut</th>
              <th>Priorité</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.map((item) => (
              <tr key={item.id}>
                <td><Link to={`/interventions/${item.id}`}>{item.code}</Link></td>
                <td>{item.deviceName}</td>
                <td>{item.clientName}</td>
                <td>{item.status}</td>
                <td>{item.priority}</td>
                <td>
                  <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(item.id)}>
                    Supprimer
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </StateView>
    </div>
  );
}
