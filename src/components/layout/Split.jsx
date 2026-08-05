"use client";

import { useUI } from "@/context/WorkspaceProvider";

/** Controls on the left, output on the right. Stacks on mobile. */
export default function Split({ left, right }) {
  const { c } = useUI();
  return (
    <div className="flex flex-col lg:flex-row h-full">
      <div className="w-full lg:w-[380px] lg:flex-shrink-0 p-6 lg:overflow-y-auto" style={{ borderRight: `1px solid ${c.line}` }}>
        {left}
      </div>
      <div className="flex-1 p-6 lg:overflow-y-auto" style={{ background: c.bg }}>
        {right}
      </div>
    </div>
  );
}
