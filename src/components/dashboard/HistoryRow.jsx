"use client";

import { useState } from "react";
import { Star, Trash2 } from "lucide-react";
import { useUI } from "@/context/WorkspaceProvider";
import { CHANNEL, MONO } from "@/lib/theme";
import { CopyBtn } from "@/components/ui";

export default function HistoryRow({ h }) {
  const { c, toggleStar, remove } = useUI();
  const [open, setOpen] = useState(false);

  return (
    <div className="rounded-lg" style={{ background: c.panel, border: `1px solid ${c.line}` }}>
      <div className="flex items-center gap-3 px-4 py-3">
        <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: CHANNEL[h.channel] || c.faint }} />
        <button type="button" onClick={() => setOpen(!open)} className="flex-1 text-left min-w-0" aria-expanded={open}>
          <div className="text-xs font-medium truncate">{h.title}</div>
          <div style={{ fontFamily: MONO, fontSize: 10, color: c.faint }}>{h.tool.toUpperCase()} · {h.at}</div>
        </button>
        <CopyBtn text={h.body} />
        <button type="button" onClick={() => toggleStar(h.id)} className="p-1.5" style={{ color: h.starred ? c.warn : c.faint }} aria-label="Star">
          <Star size={14} fill={h.starred ? c.warn : "none"} />
        </button>
        <button type="button" onClick={() => remove(h.id)} className="p-1.5" style={{ color: c.faint }} aria-label="Delete">
          <Trash2 size={14} />
        </button>
      </div>
      {open && (
        <div
          className="px-4 pb-4 text-[11px] leading-relaxed whitespace-pre-wrap max-h-72 overflow-auto"
          style={{ color: c.mute, borderTop: `1px solid ${c.line}`, paddingTop: 14 }}
        >
          {h.body}
        </div>
      )}
    </div>
  );
}
