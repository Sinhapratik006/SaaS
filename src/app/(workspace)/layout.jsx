"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useUI } from "@/context/WorkspaceProvider";
import Sidebar from "@/components/layout/Sidebar";
import Topbar from "@/components/layout/Topbar";
import UpgradeModal from "@/components/billing/UpgradeModal";

export default function WorkspaceLayout({ children }) {
  const { c, user, hydrated } = useUI();
  const router = useRouter();

  // Wait for localStorage before deciding, otherwise every reload bounces to /auth.
  useEffect(() => {
    if (hydrated && !user) router.replace("/auth");
  }, [hydrated, user, router]);

  if (!hydrated || !user) {
    return <div style={{ minHeight: "100vh", background: c.bg }} />;
  }

  return (
    <div className="flex h-screen overflow-hidden" style={{ background: c.bg, color: c.text }}>
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <Topbar />
        <main className="flex-1 overflow-y-auto">{children}</main>
      </div>
      <UpgradeModal />
    </div>
  );
}
