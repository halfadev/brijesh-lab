const internalSystems = ["ERP and orders", "Planning", "Inventory", "Quality", "Warehouse", "Finance"];
const networkPartners = ["Suppliers", "CMO / CDMO", "External labs", "Packagers", "Carriers", "3PLs", "Distributors", "Customers"];

export function FourWallsNetworkVisual() {
  return (
    <figure className="investigation-figure visibility-boundary-visual">
      <div className="visibility-diagram">
        <div className="visibility-boundary-grid">
          <div className="visibility-panel" role="group" aria-labelledby="four-wall-heading">
            <span className="investigation-label">Controlled boundary</span>
            <p className="visibility-panel-title" id="four-wall-heading">Inside the four walls</p>
            <ul className="visibility-node-list" role="list">
              {internalSystems.map((system) => <li key={system}>{system}</li>)}
            </ul>
            <p className="visibility-panel-note">Deep internal integration can make this view accurate, current, and complete.</p>
          </div>
          <div className="visibility-panel visibility-partners" role="group" aria-labelledby="network-heading">
            <span className="investigation-label">Independent organizations</span>
            <p className="visibility-panel-title" id="network-heading">The operating network</p>
            <p className="visibility-hub">Brand owner</p>
            <ul className="visibility-node-list" role="list">
              {networkPartners.map((partner) => <li key={partner}>{partner}</li>)}
            </ul>
            <p className="visibility-panel-note">Critical evidence now depends on participation, shared meaning, timing, identity, and permission.</p>
          </div>
        </div>
      </div>
      <figcaption>
        <span className="investigation-label">Figure 01 · Operating boundary</span>
        <p><strong>Your systems can be integrated and your network can still be fragmented.</strong> Internal clarity does not guarantee visibility into the external milestones that determine supply performance.</p>
      </figcaption>
    </figure>
  );
}
