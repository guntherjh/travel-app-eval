export function TripExport() {
  return (
    <section className="trip-export">
      <h2>Export</h2>
      <button className="action" id="export-trip-pdf" onClick={() => window.print()}>
        Export as PDF
      </button>
      <button className="action" id="export-trip-calendar" onClick={() => undefined}>
        Add to calendar
      </button>
    </section>
  );
}
