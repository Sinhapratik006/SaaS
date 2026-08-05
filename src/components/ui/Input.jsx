"use client";

import { useUI } from "@/context/WorkspaceProvider";
import { MONO, SANS } from "@/lib/theme";

export default function Input({ value, onChange, placeholder, mono, readOnly, type = "text" }) {
  const { c } = useUI();
  return (
    <input
      type={type}
      value={value}
      readOnly={readOnly}
      onChange={e => onChange?.(e.target.value)}
      placeholder={placeholder}
      className="w-full rounded-lg px-3 py-2.5 outline-none text-sm focus:outline focus:outline-1"
      style={{
        background: c.panel2,
        border: `1px solid ${c.line}`,
        color: c.text,
        outlineColor: c.accent,
        fontFamily: mono ? MONO : SANS,
      }}
    />
  );
}
