import { useState } from "react";

const SECTIONS = ["Flights", "Hotels", "Activities"] as const;

export function TripSections() {
  const [open, setOpen] = useState<string>(SECTIONS[0]);
  return (
    <nav className="trip-sections">
      {SECTIONS.map((section) => (
        <button key={section} className="section-tab" onClick={() => setOpen(section)}>
          {section}
          {open === section ? " (open)" : ""}
        </button>
      ))}
    </nav>
  );
}
