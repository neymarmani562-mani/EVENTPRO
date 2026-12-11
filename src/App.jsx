import { Routes, Route, Navigate } from "react-router-dom";
import "./App.css";
import Home from "./pages/Home.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import { configured } from "./services/supabase";

export default function App() {
  if (!configured) {
    return (
      <div className="auth-page">
        <div className="auth-card">
          <h2>Supabase not connected</h2>
          <p className="auth-sub">
            Create a file named <b>.env</b> in the EVENTPRO folder (copy .env.example),
            add your Supabase URL and key, then restart <b>npm run dev</b>.
          </p>
        </div>
      </div>
    );
  }

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route
        path="/dashboard/*"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
