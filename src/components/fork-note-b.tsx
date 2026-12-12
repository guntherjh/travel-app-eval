import { useState } from "react";

export function ForkNote203545640b() {
  const [saved, setSaved] = useState(false);
  return (
    <button data-eval-run="fork-203545640-b" className="btn" onClick={() => setSaved(true)}>
      {saved ? "Saved" : "Save fork note b"}
    </button>
  );
}
