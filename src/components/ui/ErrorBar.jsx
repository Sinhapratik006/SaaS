"use client";

import { useUI } from "@/context/WorkspaceProvider";

export default function ErrorBar({ msg }) {
  const { c } = useUI();
  if (!msg) return null;
  return (
    <div
      role="alert"
      className="rounded-lg px-3 py-2.5 text-xs mb-4"
      style={{ background: "rgba(229,72,77,0.1)", border: "1px solid rgba(229,72,77,0.3)", color: c.bad }}
    >
      {msg}
    </div>
  );
}
