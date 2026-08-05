"use client";

import { useUI } from "@/context/WorkspaceProvider";
import { MONO } from "@/lib/theme";

/** invert: for scores where low is good, like spam risk. */
export default function Meter({ value, label, invert }) {
  const { c } = useUI();
  const v = invert ? 100 - value : value;
  const col = v > 70 ? c.good : v > 45 ? c.warn : c.bad;

  return (
    <div>
      <div className="flex items-baseline justify-between mb-1.5">
        <span style={{ fontFamily: MONO, fontSize: 10, letterSpacing: "0.08em", color: c.faint }}>
          {label.toUpperCase()}
        </span>
        <span style={{ fontFamily: MONO, fontSize: 15, color: col, fontWeight: 600 }}>{value}</span>
      </div>
      <div className="flex gap-[2px]">
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={i}
            className="h-2 flex-1 rounded-[1px]"
            style={{
              background: i < Math.round(v / 5) ? col : c.line,
              opacity: i < Math.round(v / 5) ? 1 : 0.6,
            }}
          />
        ))}
      </div>
    </div>
  );
}
