"use client";

import { useState } from "react";
import { ChevronRight } from "lucide-react";
import { useUI } from "@/context/WorkspaceProvider";
import { FAQS } from "@/lib/content";
import { Eyebrow } from "@/components/ui";

export default function Faq() {
  const { c } = useUI();
  const [open, setOpen] = useState(0);

  return (
    <section className="max-w-3xl mx-auto px-6 py-16" style={{ borderTop: `1px solid ${c.line}` }}>
      <Eyebrow>QUESTIONS</Eyebrow>
      <div className="mt-6">
        {FAQS.map(([q, a], i) => (
          <div key={q} style={{ borderBottom: `1px solid ${c.line}` }}>
            <button
              type="button"
              onClick={() => setOpen(open === i ? -1 : i)}
              aria-expanded={open === i}
              className="w-full text-left py-4 flex items-center justify-between gap-4"
            >
              <span className="text-sm font-medium">{q}</span>
              <ChevronRight
                size={15}
                style={{ color: c.faint, transform: open === i ? "rotate(90deg)" : "none", transition: "transform .15s", flexShrink: 0 }}
              />
            </button>
            {open === i && <p className="pb-5 text-xs leading-relaxed max-w-2xl" style={{ color: c.mute }}>{a}</p>}
          </div>
        ))}
      </div>
    </section>
  );
}
