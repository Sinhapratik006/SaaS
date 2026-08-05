"use client";

import { useRouter } from "next/navigation";
import { Sun, Moon } from "lucide-react";
import { useUI } from "@/context/WorkspaceProvider";
import { Btn } from "@/components/ui";
import Logo from "@/components/layout/Logo";

export default function LandingNav() {
  const { c, dark, setDark } = useUI();
  const router = useRouter();

  return (
    <header className="sticky top-0 z-30 backdrop-blur-md" style={{ background: `${c.bg}CC`, borderBottom: `1px solid ${c.line}` }}>
      <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
        <Logo />
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setDark(!dark)}
            className="p-2 rounded-lg"
            style={{ color: c.mute }}
            aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
          >
            {dark ? <Sun size={15} /> : <Moon size={15} />}
          </button>
          <Btn variant="quiet" size="sm" onClick={() => router.push("/auth?mode=login")}>Sign in</Btn>
          <Btn size="sm" onClick={() => router.push("/auth")}>Start free</Btn>
        </div>
      </div>
    </header>
  );
}
