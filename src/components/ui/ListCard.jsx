"use client";

import { useUI } from "@/context/WorkspaceProvider";
import Panel from "./Panel";
import Eyebrow from "./Eyebrow";

export default function ListCard({ title, items, tone }) {
  const { c } = useUI();
  return (
    <Panel>
      <Eyebrow>{title.toUpperCase()}</Eyebrow>
      <ul className="mt-3 space-y-2.5">
        {(items || []).map((x, i) => (
          <li key={i} className="flex gap-2.5 text-xs leading-relaxed" style={{ color: c.mute }}>
            <span className="w-1 h-1 rounded-full mt-1.5 flex-shrink-0" style={{ background: tone || c.faint }} />
            {x}
          </li>
        ))}
      </ul>
    </Panel>
  );
}
