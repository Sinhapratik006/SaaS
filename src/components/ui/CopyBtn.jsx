"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { useUI } from "@/context/WorkspaceProvider";

export default function CopyBtn({ text }) {
  const { c } = useUI();
  const [done, setDone] = useState(false);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      return; // clipboard blocked, say nothing rather than flash a false success
    }
    setDone(true);
    timer.current = setTimeout(() => setDone(false), 1400);
  }

  return (
    <button type="button" onClick={copy} className="p-1.5 rounded-md" style={{ color: done ? c.good : c.faint }} title="Copy" aria-label="Copy">
      {done ? <Check size={14} /> : <Copy size={14} />}
    </button>
  );
}
