import { Routes, Route, Navigate } from "react-router-dom";
import Sidebar from "../dashboard/Sidebar.jsx";
import Overview from "../dashboard/Overview.jsx";
import Bookings from "../dashboard/Bookings.jsx";
import Customers from "../dashboard/Customers.jsx";
import Payments from "../dashboard/Payments.jsx";
import Vendors from "../dashboard/Vendors.jsx";

export default function Dashboard() {
  return (
    <div className="dash-layout">
      <Sidebar />
      <main className="dash-main">
        <Routes>
          <Route index element={<Overview />} />
          <Route path="bookings" element={<Bookings />} />
          <Route path="customers" element={<Customers />} />
          <Route path="payments" element={<Payments />} />
          <Route path="vendors" element={<Vendors />} />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </main>
    </div>
  );
}
