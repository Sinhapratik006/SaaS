"use client";

import { useUI } from "@/context/WorkspaceProvider";
import { QUICK } from "@/lib/quick-tools";
import { Eyebrow } from "@/components/ui";

export default function QuickGrid({ pick }) {
  const { c } = useUI();
  return (
    <div className="p-6 md:p-8 max-w-5xl">
      <Eyebrow>TOOLS</Eyebrow>
      <h2 className="mt-2 mb-6 text-xl font-semibold tracking-tight">Small tools for the rest of the week</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {QUICK.map(t => (
          <button
            key={t.id}
            type="button"
            onClick={() => pick(t.id)}
            className="text-left rounded-xl p-4 transition-colors"
            style={{ background: c.panel, border: `1px solid ${c.line}` }}
          >
            <t.icon size={16} style={{ color: c.accent }} />
            <div className="mt-3 text-sm font-medium">{t.name}</div>
            <div className="mt-1 text-xs leading-relaxed" style={{ color: c.mute }}>{t.desc}</div>
          </button>
        ))}
      </div>
    </div>
  );
}
