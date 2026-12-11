import DataPage from "./DataPage.jsx";

const services = ["Catering", "Decoration", "Photography", "Sound & Lights", "Venue", "Other"];

export default function Vendors() {
  return (
    <DataPage
      title="Vendors"
      collection="vendors"
      fields={[
        { name: "name", label: "Vendor name", required: true },
        { name: "service", label: "Service", type: "select", options: services },
        { name: "phone", label: "Phone", type: "tel" },
        { name: "city", label: "City" },
      ]}
      columns={[
        { label: "Vendor", key: "name" },
        { label: "Service", key: "service" },
        { label: "Phone", key: "phone" },
        { label: "City", key: "city" },
      ]}
    />
  );
}
