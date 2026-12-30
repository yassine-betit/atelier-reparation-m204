import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { deleteClient, fetchClients } from "../features/clients/clientsSlice";
import StateView from "../components/StateView";

export default function ClientsPage() {
  const dispatch = useDispatch();
  const { items, status, error } = useSelector((state) => state.clients);

  useEffect(() => {
    dispatch(fetchClients());
  }, [dispatch]);

  return (
    <div>
      <h2 className="mb-3">Clients (ADMIN)</h2>
      <StateView
        status={status}
        error={error}
        isEmpty={status === "succeeded" && items.length === 0}
        onRetry={() => dispatch(fetchClients())}
      >
        <ul className="list-group">
          {items.map((c) => (
            <li key={c.id} className="list-group-item d-flex justify-content-between align-items-center">
              <span>{c.name} — {c.phone}</span>
              <button className="btn btn-sm btn-outline-danger" onClick={() => dispatch(deleteClient(c.id))}>
                Supprimer
              </button>
            </li>
          ))}
        </ul>
      </StateView>
    </div>
  );
}
