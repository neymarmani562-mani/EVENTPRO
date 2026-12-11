import DataPage from "./DataPage.jsx";

const statuses = ["Pending", "Confirmed", "Completed", "Cancelled"];

export default function Bookings() {
  return (
    <DataPage
      title="Bookings"
      collection="bookings"
      fields={[
        { name: "eventName", label: "Event name", required: true },
        { name: "customer", label: "Customer", required: true },
        { name: "date", label: "Event date", type: "date", required: true },
        { name: "venue", label: "Venue" },
        { name: "status", label: "Status", type: "select", options: statuses },
      ]}
      columns={[
        { label: "Event", key: "eventName" },
        { label: "Customer", key: "customer" },
        { label: "Date", key: "date" },
        { label: "Venue", key: "venue" },
        {
          label: "Status",
          render: (b) => <span className={`badge ${b.status.toLowerCase()}`}>{b.status}</span>,
        },
      ]}
    />
  );
}
