"use client";

import { useUI } from "@/context/WorkspaceProvider";

export default function Empty({ icon: Icon, title, body }) {
  const { c } = useUI();
  return (
    <div className="h-full flex flex-col items-center justify-center text-center py-20 px-8">
      <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-4" style={{ background: c.panel2, border: `1px solid ${c.line}` }}>
        <Icon size={18} style={{ color: c.faint }} />
      </div>
      <div className="text-sm font-medium mb-1" style={{ color: c.text }}>{title}</div>
      <div className="text-xs max-w-xs leading-relaxed" style={{ color: c.mute }}>{body}</div>
    </div>
  );
}
