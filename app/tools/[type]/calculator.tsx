"use client";

import { useState } from "react";
import { money } from "@/lib/money";

export function Calculator() {
  const [area, setArea] = useState("2000");
  const [rate, setRate] = useState("2.5");
  const total = Math.max(0, Number(area) || 0) * Math.max(0, Number(rate) || 0);

  return (
    <div className="card stack form-card gap-top">
      <label>
        Square footage
        <input className="input" type="number" min="0" inputMode="decimal" value={area} onChange={(e) => setArea(e.target.value)} />
      </label>
      <label>
        Price per sq ft
        <input className="input" type="number" min="0" step="0.01" inputMode="decimal" value={rate} onChange={(e) => setRate(e.target.value)} />
      </label>
      <div aria-live="polite">
        <span className="muted">Estimated total</span>
        <div className="price">{money(total * 100)}</div>
      </div>
    </div>
  );
}
