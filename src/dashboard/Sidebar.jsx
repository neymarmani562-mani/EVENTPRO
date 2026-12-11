import { Link, NavLink, useNavigate } from "react-router-dom";
import { logout } from "../services/auth";
import { useAuth, businessOf } from "../services/AuthContext";

const items = [
  ["/dashboard", "Overview", "📊", true],
  ["/dashboard/bookings", "Bookings", "📅"],
  ["/dashboard/customers", "Customers", "👥"],
  ["/dashboard/payments", "Payments", "💳"],
  ["/dashboard/vendors", "Vendors", "🤝"],
];

export default function Sidebar() {
  const navigate = useNavigate();
  const { user } = useAuth();

  const out = async () => {
    await logout();
    navigate("/");
  };

  return (
    <aside className="sidebar">
      <Link to="/" className="logo">EVENT<span>PRO</span></Link>

      <nav className="side-nav">
        {items.map(([to, label, icon, end]) => (
          <NavLink key={to} to={to} end={end}>
            <span>{icon}</span> {label}
          </NavLink>
        ))}
      </nav>

      <div className="side-user">
        <p>{businessOf(user)}</p>
        <small>{user?.email}</small>
        <button className="login-btn" onClick={out}>Logout</button>
      </div>
    </aside>
  );
}
