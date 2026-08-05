"use client";

import { useUI } from "@/context/WorkspaceProvider";
import { MONO } from "@/lib/theme";

export default function Eyebrow({ children }) {
  const { c } = useUI();
  return <div style={{ fontFamily: MONO, fontSize: 10, letterSpacing: "0.12em", color: c.faint }}>{children}</div>;
}
