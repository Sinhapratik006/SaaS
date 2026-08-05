"use client";

import { useMemo } from "react";
import { Sparkles, Download } from "lucide-react";
import { useUI } from "@/context/WorkspaceProvider";
import { MONO } from "@/lib/theme";
import { DAILY_CREDITS } from "@/lib/content";
import { Btn, Panel, Eyebrow, Empty } from "@/components/ui";
import HistoryRow from "./HistoryRow";

export default function Dashboard() {
  const { c, history, credits, premium, user, setUpgrade } = useUI();
  const starred = history.filter(h => h.starred);

  const byTool = useMemo(() => {
    const m = {};
    history.forEach(h => { m[h.tool] = (m[h.tool] || 0) + 1; });
    return Object.entries(m).sort((a, b) => b[1] - a[1]);
  }, [history]);

  function exportCsv() {
    const csv = "tool,title,when\n" + history.map(h => `"${h.tool}","${h.title}","${h.at}"`).join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "groundswell-history.csv";
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="p-6 md:p-8 max-w-5xl">
      <Eyebrow>WORKSPACE</Eyebrow>
      <h2 className="mt-2 mb-6 text-xl font-semibold tracking-tight">Good to see you, {user?.name || "Creator"}</h2>

      <div className="grid sm:grid-cols-3 gap-3 mb-4">
        <Panel>
          <Eyebrow>CREDITS TODAY</Eyebrow>
          <div className="mt-2 text-2xl font-semibold" style={{ fontFamily: MONO }}>
            {premium ? "∞" : credits}
            <span className="text-sm font-normal" style={{ color: c.faint }}>{premium ? "" : ` / ${DAILY_CREDITS}`}</span>
          </div>
          {!premium && (
            <div className="mt-3 flex gap-[2px]">
              {Array.from({ length: DAILY_CREDITS }).map((_, i) => (
                <div key={i} className="h-1.5 flex-1 rounded-sm" style={{ background: i < credits ? c.accent : c.line }} />
              ))}
            </div>
          )}
        </Panel>

        <Panel>
          <Eyebrow>GENERATIONS</Eyebrow>
          <div className="mt-2 text-2xl font-semibold" style={{ fontFamily: MONO }}>{history.length}</div>
          <div className="mt-2 text-[11px]" style={{ color: c.faint }}>
            {byTool[0] ? `mostly ${byTool[0][0].toLowerCase()}` : "nothing yet"}
          </div>
        </Panel>

        <Panel>
          <Eyebrow>PLAN</Eyebrow>
          <div className="mt-2 text-2xl font-semibold tracking-tight">{premium ? "Premium" : "Free"}</div>
          {!premium && <div className="mt-2"><Btn size="sm" variant="soft" onClick={() => setUpgrade(true)}>Upgrade</Btn></div>}
        </Panel>
      </div>

      {!history.length ? (
        <Panel><Empty icon={Sparkles} title="Nothing saved yet" body="Every generation lands here. Star the ones worth keeping." /></Panel>
      ) : (
        <>
          {!!starred.length && (
            <>
              <div className="mt-8 mb-3"><Eyebrow>SAVED</Eyebrow></div>
              <div className="space-y-2">{starred.map(h => <HistoryRow key={h.id} h={h} />)}</div>
            </>
          )}

          <div className="mt-8 mb-3 flex items-center justify-between">
            <Eyebrow>HISTORY</Eyebrow>
            <button
              type="button"
              onClick={exportCsv}
              className="flex items-center gap-1.5 text-[11px]"
              style={{ color: c.faint, fontFamily: MONO }}
            >
              <Download size={12} /> EXPORT CSV
            </button>
          </div>
          <div className="space-y-2">{history.map(h => <HistoryRow key={h.id} h={h} />)}</div>
        </>
      )}
    </div>
  );
}
