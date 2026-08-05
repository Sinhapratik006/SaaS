"use client";

import { useState } from "react";
import QuickGrid from "@/components/tools/QuickGrid";
import QuickTool from "@/components/tools/QuickTool";
import { getQuickTool } from "@/lib/quick-tools";

export default function ToolsPage() {
  const [active, setActive] = useState(null);
  const tool = getQuickTool(active);

  return tool
    ? <QuickTool tool={tool} back={() => setActive(null)} />
    : <QuickGrid pick={setActive} />;
}
