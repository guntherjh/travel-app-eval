import { useState } from "react";

export function TripNote() {
  const [saved, setSaved] = useState(false);
  return (
    <section className="trip-note">
      <h2>Trip note</h2>
      <button data-eval-run="mxjk27r1-674a" className="btn" onClick={() => setSaved(true)}>
        Save note
      </button>
      {saved && <span>Saved</span>}
    </section>
  );
}
