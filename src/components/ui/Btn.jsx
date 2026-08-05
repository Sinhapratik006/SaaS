"use client";

import { useUI } from "@/context/WorkspaceProvider";

export default function Btn({ children, onClick, variant = "primary", size = "md", disabled, full, icon: Icon, type = "button", style }) {
  const { c } = useUI();
  const pad = size === "sm" ? "px-3 py-1.5 text-xs" : size === "lg" ? "px-6 py-3 text-sm" : "px-4 py-2 text-sm";
  const styles = {
    primary: { background: c.accent, color: "#fff", border: "1px solid transparent" },
    ghost: { background: "transparent", color: c.text, border: `1px solid ${c.line}` },
    quiet: { background: "transparent", color: c.mute, border: "1px solid transparent" },
    soft: { background: c.accentSoft, color: c.accent, border: `1px solid ${c.accentSoft}` },
  }[variant];

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${pad} ${full ? "w-full" : ""} rounded-lg font-medium inline-flex items-center justify-center gap-2 transition-opacity focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2`}
      style={{
        ...styles,
        outlineColor: c.accent,
        opacity: disabled ? 0.45 : 1,
        cursor: disabled ? "not-allowed" : "pointer",
        ...style,
      }}
    >
      {Icon && <Icon size={size === "sm" ? 13 : 15} />}
      {children}
    </button>
  );
}
