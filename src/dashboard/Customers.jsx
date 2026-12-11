import DataPage from "./DataPage.jsx";

export default function Customers() {
  return (
    <DataPage
      title="Customers"
      collection="customers"
      fields={[
        { name: "name", label: "Name", required: true },
        { name: "phone", label: "Phone", type: "tel" },
        { name: "email", label: "Email", type: "email" },
        { name: "city", label: "City" },
      ]}
      columns={[
        { label: "Name", key: "name" },
        { label: "Phone", key: "phone" },
        { label: "Email", key: "email" },
        { label: "City", key: "city" },
      ]}
    />
  );
}
