import DataPage from "./DataPage.jsx";

export const inr = (n) => "₹" + Number(n || 0).toLocaleString("en-IN");

export default function Payments() {
  return (
    <DataPage
      title="Payments"
      collection="payments"
      fields={[
        { name: "customer", label: "Customer", required: true },
        { name: "event", label: "Event" },
        { name: "total", label: "Total amount (₹)", type: "number", required: true },
        { name: "advance", label: "Advance paid (₹)", type: "number" },
        { name: "date", label: "Payment date", type: "date" },
      ]}
      columns={[
        { label: "Customer", key: "customer" },
        { label: "Event", key: "event" },
        { label: "Total", render: (p) => inr(p.total) },
        { label: "Advance", render: (p) => inr(p.advance) },
        {
          label: "Balance",
          render: (p) => {
            const bal = Number(p.total || 0) - Number(p.advance || 0);
            return <b className={bal > 0 ? "due" : "paid"}>{inr(bal)}</b>;
          },
        },
        { label: "Date", key: "date" },
      ]}
    />
  );
}
