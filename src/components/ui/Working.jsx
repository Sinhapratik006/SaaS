"use client";

import { Loader2 } from "lucide-react";
import { useUI } from "@/context/WorkspaceProvider";

export default function Working({ label }) {
  const { c } = useUI();
  return (
    <div className="flex items-center gap-3 rounded-xl px-4 py-4" style={{ background: c.panel, border: `1px solid ${c.line}` }}>
      <Loader2 size={15} className="animate-spin" style={{ color: c.accent }} />
      <span className="text-xs" style={{ color: c.mute }}>{label}…</span>
    </div>
  );
}
