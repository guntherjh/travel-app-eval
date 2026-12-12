import { useState } from "react";

export function ForkNote1955423112b() {
  const [saved, setSaved] = useState(false);
  return (
    <button data-eval-run="fork-1955423112-b" className="btn" onClick={() => setSaved(true)}>
      {saved ? "Saved" : "Save fork note b"}
    </button>
  );
}
