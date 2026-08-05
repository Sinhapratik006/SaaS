"use client";

import { useUI } from "@/context/WorkspaceProvider";
import { MONO } from "@/lib/theme";

export default function Field({ label, hint, children }) {
  const { c } = useUI();
  return (
    <label className="block mb-4">
      <div className="flex items-baseline justify-between mb-1.5">
        <span style={{ fontFamily: MONO, fontSize: 10, letterSpacing: "0.09em", color: c.faint }}>
          {label.toUpperCase()}
        </span>
        {hint && <span style={{ fontSize: 11, color: c.faint }}>{hint}</span>}
      </div>
      {children}
    </label>
  );
}
