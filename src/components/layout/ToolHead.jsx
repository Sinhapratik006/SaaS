"use client";

import { useUI } from "@/context/WorkspaceProvider";

export default function ToolHead({ icon: Icon, col, title, sub }) {
  const { c } = useUI();
  return (
    <div className="mb-6">
      <div className="flex items-center gap-2.5 mb-1.5">
        <Icon size={16} style={{ color: col }} />
        <span className="font-semibold tracking-tight">{title}</span>
      </div>
      <p className="text-xs leading-relaxed" style={{ color: c.mute }}>{sub}</p>
    </div>
  );
}
