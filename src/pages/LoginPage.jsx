import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Navigate } from "react-router-dom";
import { login } from "../features/auth/authSlice";

export default function LoginPage() {
  const { user, error } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const [email, setEmail] = useState("admin@atelier.ma");
  const [password, setPassword] = useState("123");

  if (user) return <Navigate to="/dashboard" replace />;

  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(login({ email, password }));
  };

  return (
    <div className="container py-5" style={{ maxWidth: 420 }}>
      <div className="card shadow-sm">
        <div className="card-body">
          <h3 className="card-title mb-3">Connexion AtelierPro</h3>
          {error && <div className="alert alert-danger">{error}</div>}
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label">Email</label>
              <input className="form-control" value={email} onChange={(e) => setEmail(e.target.value)} />
            </div>
            <div className="mb-3">
              <label className="form-label">Mot de passe</label>
              <input type="password" className="form-control" value={password} onChange={(e) => setPassword(e.target.value)} />
            </div>
            <button className="btn btn-primary w-100">Se connecter</button>
          </form>
          <hr />
          <small className="text-muted d-block">Admin : admin@atelier.ma / 123</small>
          <small className="text-muted d-block">Tech : tech@atelier.ma / 123</small>
        </div>
      </div>
    </div>
  );
}
