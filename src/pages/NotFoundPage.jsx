import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <div className="container py-5 text-center">
      <h1>404</h1>
      <p>Page introuvable.</p>
      <Link className="btn btn-primary" to="/dashboard">Retour au tableau de bord</Link>
    </div>
  );
}
