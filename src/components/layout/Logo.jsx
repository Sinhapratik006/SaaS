"use client";

import { useUI } from "@/context/WorkspaceProvider";

export default function Logo({ size = 24, showName = true }) {
  const { c } = useUI();
  return (
    <div className="flex items-center gap-2">
      <div className="rounded-md flex items-center justify-center" style={{ background: c.accent, width: size, height: size }}>
        <div className="rounded-full" style={{ background: "#fff", width: size / 3, height: size / 3 }} />
      </div>
      {showName && <span className="font-semibold tracking-tight">Groundswell</span>}
    </div>
  );
}
