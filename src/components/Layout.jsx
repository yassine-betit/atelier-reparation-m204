import { useDispatch, useSelector } from "react-redux";
import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import { logout } from "../features/auth/authSlice";

export default function Layout() {
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  return (
    <div>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container">
          <Link className="navbar-brand fw-bold" to="/dashboard">
            AtelierPro
          </Link>
          <div className="collapse navbar-collapse show">
            <ul className="navbar-nav me-auto">
              <li className="nav-item">
                <NavLink className="nav-link" to="/dashboard">Tableau de bord</NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link" to="/interventions">Interventions</NavLink>
              </li>
              {user?.role === "ADMIN" && (
                <li className="nav-item">
                  <NavLink className="nav-link" to="/clients">Clients</NavLink>
                </li>
              )}
            </ul>
            <span className="navbar-text me-3">
              {user?.name} ({user?.role})
            </span>
            <button className="btn btn-outline-light btn-sm" onClick={handleLogout}>
              Déconnexion
            </button>
          </div>
        </div>
      </nav>
      <main className="container py-4 fade-in">
        <Outlet />
      </main>
    </div>
  );
}
