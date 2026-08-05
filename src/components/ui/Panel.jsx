"use client";

import { useUI } from "@/context/WorkspaceProvider";

export default function Panel({ children, className = "", pad = true }) {
  const { c } = useUI();
  return (
    <div
      className={`rounded-xl ${pad ? "p-5" : ""} ${className}`}
      style={{ background: c.panel, border: `1px solid ${c.line}` }}
    >
      {children}
    </div>
  );
}
