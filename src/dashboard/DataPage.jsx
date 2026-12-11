import { useEffect, useState } from "react";
import { getAll, addItem, removeItem } from "../services/storage";

// One reusable page: add-form + search + table + delete.
// Bookings / Customers / Payments / Vendors just pass a config.
export default function DataPage({ title, collection, fields, columns }) {
  const blank = Object.fromEntries(
    fields.map((f) => [f.name, f.type === "select" ? f.options[0] : ""])
  );
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [form, setForm] = useState(blank);
  const [q, setQ] = useState("");

  const load = async () => {
    try {
      setItems(await getAll(collection));
      setError("");
    } catch (err) {
      setError(err.message);
    }
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  const submit = async (e) => {
    e.preventDefault();
    try {
      await addItem(collection, form);
      setForm(blank);
      await load();
    } catch (err) {
      setError(err.message);
    }
  };

  const remove = async (id) => {
    if (!window.confirm("Delete this entry?")) return;
    try {
      await removeItem(id);
      await load();
    } catch (err) {
      setError(err.message);
    }
  };

  const shown = items.filter((i) =>
    JSON.stringify(i).toLowerCase().includes(q.toLowerCase())
  );

  return (
    <>
      <h1 className="page-title">{title}</h1>
      {error && <p className="auth-error">{error}</p>}

      <form className="card form-grid" onSubmit={submit}>
        {fields.map((f) => (
          <label key={f.name}>
            {f.label}
            {f.type === "select" ? (
              <select
                value={form[f.name]}
                onChange={(e) => setForm({ ...form, [f.name]: e.target.value })}
              >
                {f.options.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            ) : (
              <input
                type={f.type || "text"}
                min={f.type === "number" ? 0 : undefined}
                value={form[f.name]}
                required={f.required}
                onChange={(e) => setForm({ ...form, [f.name]: e.target.value })}
              />
            )}
          </label>
        ))}
        <button className="primary-btn" type="submit">+ Add</button>
      </form>

      <div className="card">
        <input
          className="search"
          placeholder={`Search ${title.toLowerCase()}...`}
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />

        {loading ? (
          <p className="empty">Loading...</p>
        ) : shown.length === 0 ? (
          <p className="empty">No entries yet. Add your first one above.</p>
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  {columns.map((c) => <th key={c.label}>{c.label}</th>)}
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {shown.map((item) => (
                  <tr key={item.id}>
                    {columns.map((c) => (
                      <td key={c.label}>{c.render ? c.render(item) : item[c.key]}</td>
                    ))}
                    <td>
                      <button className="del-btn" onClick={() => remove(item.id)}>✕</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  );
}
