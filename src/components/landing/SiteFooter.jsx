"use client";

import { useUI } from "@/context/WorkspaceProvider";
import { MONO } from "@/lib/theme";

export default function SiteFooter() {
  const { c } = useUI();
  return (
    <footer
      className="max-w-6xl mx-auto px-6 py-10 flex flex-wrap items-center justify-between gap-4"
      style={{ borderTop: `1px solid ${c.line}`, fontFamily: MONO, fontSize: 11, color: c.faint }}
    >
      <span>GROUNDSWELL © {new Date().getFullYear()}</span>
      <div className="flex gap-5"><span>PRIVACY</span><span>TERMS</span><span>CONTACT</span></div>
    </footer>
  );
}
