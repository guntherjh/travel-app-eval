import { useState } from "react";

export function TripNote() {
  const [saved, setSaved] = useState(false);
  return (
    <section className="trip-note">
      <h2>Trip note</h2>
      <button data-novus-id="global-save-note" data-eval-run="mxjk27r1-55e6" className="btn" onClick={() => setSaved(true)}>
        Save note
      </button>
      {saved && <span>Saved</span>}
    </section>
  );
}
