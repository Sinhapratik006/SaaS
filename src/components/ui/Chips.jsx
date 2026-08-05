"use client";

import { useUI } from "@/context/WorkspaceProvider";

export default function Chips({ options, value, onChange }) {
  const { c } = useUI();
  return (
    <div className="flex flex-wrap gap-1.5">
      {options.map(o => {
        const on = value === o;
        return (
          <button
            key={o}
            type="button"
            onClick={() => onChange(o)}
            className="px-2.5 py-1.5 rounded-md text-xs transition-colors"
            style={{
              background: on ? c.accentSoft : "transparent",
              color: on ? c.accent : c.mute,
              border: `1px solid ${on ? c.accentSoft : c.line}`,
            }}
          >
            {o}
          </button>
        );
      })}
    </div>
  );
}
