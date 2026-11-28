import { HardLink } from "@/components/HardLink";

const records = [
  { key: "commercial", name: "Commercial", detail: "Orders · invoices" },
  { key: "inventory", name: "Inventory", detail: "Location · quantity" },
  { key: "traceability", name: "Traceability", detail: "Identity · events" },
  { key: "partner", name: "Trading partner", detail: "Shipments · receipts" },
  { key: "care", name: "Pharmacy & clinical", detail: "Dispense · care" },
];

export function RecordMap() {
  return (
    <figure className="studio-map">
      <div className="studio-map-field">
        <div className="studio-map-mark" aria-hidden="true"><span /> System map</div>
        <div className="studio-map-origin">
          <span className="studio-map-carton" aria-hidden="true"><i /><i /><i /></span>
          <strong>One medicine</strong>
        </div>
        <ul className="studio-map-records" aria-label="Five areas of record">
          {records.map(({ key, name, detail }, index) => (
            <li key={key} className={`studio-map-record studio-map-${key}`}>
              <span className="studio-map-record-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
              <div><strong>{name}</strong><span>{detail}</span></div>
            </li>
          ))}
        </ul>
      </div>
      <figcaption className="studio-map-caption">
        <span className="ui-eyebrow">Figure 01</span>
        <HardLink href="/essays/one-medicine-five-systems">One medicine, five systems of record</HardLink>
      </figcaption>
    </figure>
  );
}
