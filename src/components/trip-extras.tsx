export function TripExtras() {
  const saveTrip = () => console.log("save the trip");
  return (
    <section className="trip-extras">
      <button data-novus-id="global-save-trip-2" data-eval-run="mxjk27r1-c492" className="extra" onClick={saveTrip}>
        Save trip
      </button>
    </section>
  );
}
