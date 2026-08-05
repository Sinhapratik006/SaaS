"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Zap } from "lucide-react";
import { useUI } from "@/context/WorkspaceProvider";
import { NAV } from "@/lib/nav";
import { MONO } from "@/lib/theme";
import { DAILY_CREDITS } from "@/lib/content";
import { Btn } from "@/components/ui";
import Logo from "./Logo";

export default function Sidebar() {
  const { c, credits, premium, setUpgrade } = useUI();
  const pathname = usePathname();

  return (
    <aside className="hidden md:flex w-56 flex-col flex-shrink-0" style={{ background: c.panel, borderRight: `1px solid ${c.line}` }}>
      <div className="h-14 flex items-center px-5" style={{ borderBottom: `1px solid ${c.line}` }}>
        <Link href="/dashboard"><Logo size={20} /></Link>
      </div>

      <nav className="flex-1 p-3 space-y-0.5">
        {NAV.map(n => {
          const on = pathname.startsWith(n.href);
          return (
            <Link
              key={n.href}
              href={n.href}
              className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs transition-colors"
              style={{ background: on ? c.accentSoft : "transparent", color: on ? c.accent : c.mute }}
            >
              <n.icon size={14} />
              {n.label}
            </Link>
          );
        })}
      </nav>

      <div className="p-3" style={{ borderTop: `1px solid ${c.line}` }}>
        {!premium ? (
          <div className="rounded-lg p-3.5" style={{ background: c.panel2, border: `1px solid ${c.line}` }}>
            <div style={{ fontFamily: MONO, fontSize: 10, color: c.faint }}>{credits} / {DAILY_CREDITS} CREDITS</div>
            <div className="mt-2 mb-3 flex gap-[2px]">
              {Array.from({ length: DAILY_CREDITS }).map((_, i) => (
                <div key={i} className="h-1 flex-1 rounded-sm" style={{ background: i < credits ? c.accent : c.line }} />
              ))}
            </div>
            <Btn size="sm" full onClick={() => setUpgrade(true)}>Go Premium</Btn>
          </div>
        ) : (
          <div className="rounded-lg p-3 flex items-center gap-2" style={{ background: c.accentSoft }}>
            <Zap size={13} style={{ color: c.accent }} />
            <span className="text-xs" style={{ color: c.accent }}>Premium · unlimited</span>
          </div>
        )}
      </div>
    </aside>
  );
}
