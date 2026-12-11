import { useState } from "react";

export function TripNotes() {
  const [notes, setNotes] = useState<string[]>([]);
  return (
    <section className="trip-notes">
      <h2>Trip notes</h2>
      <ul>
        {notes.map((note, index) => (
          <li key={index}>{note}</li>
        ))}
      </ul>
      <button data-novus-id="global-add-note"
        data-eval-run="mxjk27r1-b78c"
        className="btn"
        type="button"
        onClick={() => setNotes([...notes, "New note"])}
      >
        Add note
      </button>
      <button data-novus-id="global-clear-notes" data-eval-run="mxjk27r1-b78c" className="btn" type="reset" onClick={() => setNotes([])}>
        Clear notes
      </button>
    </section>
  );
}
