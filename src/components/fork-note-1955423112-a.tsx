import { useState } from "react";

export function ForkNote1955423112a() {
  const [saved, setSaved] = useState(false);
  return (
    <button data-eval-run="fork-1955423112-a" className="btn" onClick={() => setSaved(true)}>
      {saved ? "Saved" : "Save fork note a"}
    </button>
  );
}
