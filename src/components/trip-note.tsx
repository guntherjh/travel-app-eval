import { useState } from "react";

export function TripNote() {
  const [saved, setSaved] = useState(false);
  return (
    <section className="trip-note">
      <h2>Trip note</h2>
      <button data-eval-run="mxjrbpw5-3635" className="btn" onClick={() => setSaved(true)}>
        Save note
      </button>
      {saved && <span>Saved</span>}
    </section>
  );
}
