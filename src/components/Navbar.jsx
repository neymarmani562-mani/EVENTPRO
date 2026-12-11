import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { logout } from "../services/auth";
import { useAuth } from "../services/AuthContext";

const links = [
  ["Home", "/#home"],
  ["Features", "/#features"],
  ["Pricing", "/#pricing"],
  ["About", "/#about"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const { user } = useAuth();

  const doLogout = async () => {
    await logout();
    setOpen(false);
    navigate("/");
  };

  return (
    <>
      <nav className="navbar">
        <Link to="/" className="logo">
          EVENT<span>PRO</span>
        </Link>

        <div className="nav-links">
          {links.map(([label, to]) => (
            <Link key={label} to={to}>{label}</Link>
          ))}
        </div>

        <div className="nav-buttons">
          {user ? (
            <>
              <button className="login-btn" onClick={doLogout}>Logout</button>
              <button className="start-btn" onClick={() => navigate("/dashboard")}>
                Dashboard
              </button>
            </>
          ) : (
            <>
              <button className="login-btn" onClick={() => navigate("/login")}>Login</button>
              <button className="start-btn" onClick={() => navigate("/register")}>
                Get Started
              </button>
            </>
          )}
        </div>

        <button className="menu-btn" aria-label="Menu" onClick={() => setOpen(!open)}>
          {open ? "✕" : "☰"}
        </button>
      </nav>

      {open && (
        <div className="mobile-menu">
          {links.map(([label, to]) => (
            <Link key={label} to={to} onClick={() => setOpen(false)}>{label}</Link>
          ))}
        </div>
      )}
    </>
  );
}
