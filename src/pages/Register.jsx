import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { register } from "../services/auth";

export default function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", business: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const loggedIn = await register(form);
      if (loggedIn) navigate("/dashboard");
      else setNotice("Account created! Check your email and click the confirmation link, then login.");
    } catch (err) {
      setError(err.message);
    }
    setBusy(false);
  };

  return (
    <div className="auth-page">
      <form className="auth-card" onSubmit={submit}>
        <Link to="/" className="logo">EVENT<span>PRO</span></Link>
        <h2>Start your free trial</h2>
        <p className="auth-sub">Create your EventPro account</p>
        {error && <p className="auth-error">{error}</p>}
        {notice && <p className="modal-note">{notice}</p>}
        <input placeholder="Your name" value={form.name} onChange={set("name")} required />
        <input placeholder="Business name" value={form.business} onChange={set("business")} required />
        <input type="email" placeholder="Email" value={form.email} onChange={set("email")} required />
        <input type="password" placeholder="Password (min 6 characters)" minLength={6} value={form.password} onChange={set("password")} required />
        <button className="primary-btn" type="submit" disabled={busy}>
          {busy ? "Please wait..." : "Create Account"}
        </button>
        <p className="auth-switch">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </form>
    </div>
  );
}
