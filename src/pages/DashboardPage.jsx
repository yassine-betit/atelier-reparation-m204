import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchInterventions } from "../features/interventions/interventionsSlice";
import { fetchParts } from "../features/parts/partsSlice";
import { selectDashboardKpis } from "../features/interventions/interventionsSelectors";
import StateView from "../components/StateView";

export default function DashboardPage() {
  const dispatch = useDispatch();
  const { status, error } = useSelector((state) => state.interventions);
  const kpis = useSelector(selectDashboardKpis);

  const load = () => {
    dispatch(fetchInterventions());
    dispatch(fetchParts());
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <div>
      <h2 className="mb-4">Tableau de bord</h2>
      <StateView status={status} error={error} isEmpty={false} onRetry={load}>
        <div className="row g-3">
          <div className="col-md-3"><div className="card p-3 shadow-sm"><h6>Total interventions</h6><h3>{kpis.total}</h3></div></div>
          <div className="col-md-3"><div className="card p-3 shadow-sm"><h6>En cours</h6><h3>{kpis.enCours}</h3></div></div>
          <div className="col-md-3"><div className="card p-3 shadow-sm"><h6>Chiffre d'affaires</h6><h3>{kpis.chiffreAffaires} DH</h3></div></div>
          <div className="col-md-3"><div className="card p-3 shadow-sm"><h6>Pièces critiques</h6><h3>{kpis.piecesCritiques}</h3></div></div>
        </div>
      </StateView>
    </div>
  );
}
