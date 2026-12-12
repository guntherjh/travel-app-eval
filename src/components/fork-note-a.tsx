import { useState } from "react";

export function ForkNote203545640a() {
  const [saved, setSaved] = useState(false);
  return (
    <button data-eval-run="fork-203545640-a" className="btn" onClick={() => setSaved(true)}>
      {saved ? "Saved" : "Save fork note a"}
    </button>
  );
}
