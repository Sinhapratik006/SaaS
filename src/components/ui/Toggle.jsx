"use client";

import { useUI } from "@/context/WorkspaceProvider";

export default function Toggle({ on, set, label }) {
  const { c } = useUI();
  return (
    <button type="button" role="switch" aria-checked={on} onClick={() => set(!on)} className="flex items-center gap-2.5 w-full text-left">
      <div className="w-8 h-[18px] rounded-full relative transition-colors flex-shrink-0" style={{ background: on ? c.accent : c.line }}>
        <div className="w-3.5 h-3.5 rounded-full absolute top-[2px] transition-all" style={{ background: "#fff", left: on ? 16 : 2 }} />
      </div>
      <span className="text-xs" style={{ color: c.text }}>{label}</span>
    </button>
  );
}
