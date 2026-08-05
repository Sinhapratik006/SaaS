"use client";

import { useUI } from "@/context/WorkspaceProvider";

export default function Area({ value, onChange, placeholder, rows = 4 }) {
  const { c } = useUI();
  return (
    <textarea
      value={value}
      onChange={e => onChange?.(e.target.value)}
      placeholder={placeholder}
      rows={rows}
      className="w-full rounded-lg px-3 py-2.5 outline-none text-sm resize-y leading-relaxed focus:outline focus:outline-1"
      style={{ background: c.panel2, border: `1px solid ${c.line}`, color: c.text, outlineColor: c.accent }}
    />
  );
}
