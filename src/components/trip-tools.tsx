export function TripTools() {
  const archiveTrip = () => console.log("archive the trip");
  return (
    <section className="trip-tools">
      <button className="tool" data-novus-id="global-save-trip" onClick={archiveTrip}>
        Archive trip
      </button>
    </section>
  );
}
