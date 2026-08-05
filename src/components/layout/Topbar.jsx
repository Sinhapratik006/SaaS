"use client";

import { usePathname, useRouter } from "next/navigation";
import { Sun, Moon } from "lucide-react";
import { useUI } from "@/context/WorkspaceProvider";
import { NAV } from "@/lib/nav";
import { MONO } from "@/lib/theme";

export default function Topbar() {
  const { c, dark, setDark, user } = useUI();
  const pathname = usePathname();
  const router = useRouter();
  const current = NAV.find(n => pathname.startsWith(n.href));

  return (
    <header
      className="h-14 flex items-center justify-between px-4 md:px-6 flex-shrink-0"
      style={{ borderBottom: `1px solid ${c.line}`, background: c.panel }}
    >
      <div className="flex items-center gap-2 md:hidden">
        <label className="sr-only" htmlFor="nav-select">Go to</label>
        <select
          id="nav-select"
          value={current?.href || NAV[0].href}
          onChange={e => router.push(e.target.value)}
          className="text-xs rounded-lg px-2 py-1.5 outline-none"
          style={{ background: c.panel2, border: `1px solid ${c.line}`, color: c.text }}
        >
          {NAV.map(n => <option key={n.href} value={n.href}>{n.label}</option>)}
        </select>
      </div>

      <div className="hidden md:block" style={{ fontFamily: MONO, fontSize: 11, color: c.faint }}>
        {(current?.label || "").toUpperCase()}
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => setDark(!dark)}
          className="p-2 rounded-lg"
          style={{ color: c.mute }}
          aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
        >
          {dark ? <Sun size={15} /> : <Moon size={15} />}
        </button>
        <div
          className="w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-medium"
          style={{ background: c.accentSoft, color: c.accent }}
        >
          {(user?.name || "C")[0].toUpperCase()}
        </div>
      </div>
    </header>
  );
}
