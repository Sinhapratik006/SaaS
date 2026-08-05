"use client";

import { useUI } from "@/context/WorkspaceProvider";
import { Panel } from "@/components/ui";
import Logo from "@/components/layout/Logo";

export default function AuthShell({ title, sub, children }) {
  const { c } = useUI();
  return (
    <div className="min-h-screen flex items-center justify-center px-6" style={{ background: c.bg, color: c.text }}>
      <div className="w-full max-w-sm">
        <div className="mb-8"><Logo /></div>
        <h1 className="text-xl font-semibold tracking-tight mb-1">{title}</h1>
        <p className="text-xs mb-7" style={{ color: c.mute }}>{sub}</p>
        <Panel>{children}</Panel>
      </div>
    </div>
  );
}
