import { useSelector } from "react-redux";
import { Navigate, useLocation } from "react-router-dom";

export default function ProtectedRoute({ allowedRoles, children }) {
  const { user } = useSelector((state) => state.auth);
  const location = useLocation();

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return (
      <div className="container py-5">
        <div className="alert alert-danger shadow-sm">
          <h4 className="alert-heading">Accès refusé</h4>
          <p className="mb-0">
            Votre rôle (<strong>{user.role}</strong>) ne permet pas d’accéder à cet écran.
          </p>
        </div>
      </div>
    );
  }

  return children;
}
