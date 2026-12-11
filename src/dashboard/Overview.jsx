import { useEffect, useState } from "react";
import { getAll } from "../services/storage";
import { useAuth } from "../services/AuthContext";
import { inr } from "./Payments.jsx";

export default function Overview() {
  const { user } = useAuth();
  const [d, setD] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    Promise.all(["bookings", "customers", "payments", "vendors"].map(getAll))
      .then(([bookings, customers, payments, vendors]) =>
        setD({ bookings, customers, payments, vendors })
      )
      .catch((err) => setError(err.message));
  }, []);

  if (error) return <p className="auth-error">{error}</p>;
  if (!d) return <p className="empty">Loading...</p>;

  const today = new Date().toISOString().slice(0, 10);
  const upcoming = d.bookings
    .filter((b) => b.date >= today && b.status !== "Cancelled")
    .sort((a, b) => a.date.localeCompare(b.date));
  const total = d.payments.reduce((s, p) => s + Number(p.total || 0), 0);
  const advance = d.payments.reduce((s, p) => s + Number(p.advance || 0), 0);

  const stats = [
    ["Total Bookings", d.bookings.length],
    ["Upcoming Events", upcoming.length],
    ["Customers", d.customers.length],
    ["Vendors", d.vendors.length],
    ["Total Billed", inr(total)],
    ["Advance Received", inr(advance)],
    ["Balance Pending", inr(total - advance)],
  ];

  return (
    <>
      <h1 className="page-title">Welcome, {user?.user_metadata?.name || "friend"} 👋</h1>

      <div className="stat-grid">
        {stats.map(([label, value]) => (
          <div className="card stat" key={label}>
            <p>{label}</p>
            <h2>{value}</h2>
          </div>
        ))}
      </div>

      <div className="card">
        <h3 className="section-title">Upcoming events</h3>
        {upcoming.length === 0 ? (
          <p className="empty">No upcoming events. Add one in Bookings.</p>
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr><th>Event</th><th>Customer</th><th>Date</th><th>Venue</th></tr>
              </thead>
              <tbody>
                {upcoming.slice(0, 5).map((b) => (
                  <tr key={b.id}>
                    <td>{b.eventName}</td><td>{b.customer}</td><td>{b.date}</td><td>{b.venue}</td>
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
