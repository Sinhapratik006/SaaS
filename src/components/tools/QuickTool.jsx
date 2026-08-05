"use client";

import { useState } from "react";
import { Loader2, Sparkles } from "lucide-react";
import { useUI } from "@/context/WorkspaceProvider";
import { callClaude, parseJSON } from "@/lib/claude";
import { MONO } from "@/lib/theme";
import Split from "@/components/layout/Split";
import ToolHead from "@/components/layout/ToolHead";
import { Btn, Field, Input, Area, Chips, Panel, Eyebrow, CopyBtn, Empty, ErrorBar, Working } from "@/components/ui";

/** One screen that renders any entry from lib/quick-tools.js. */
export default function QuickTool({ tool, back }) {
  const { c, spend, save } = useUI();
  const [v, setV] = useState(() =>
    Object.fromEntries(tool.fields.map(f => [f[0], f[2] === "chips" ? f[3][0] : ""]))
  );
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [items, setItems] = useState(null);

  async function run() {
    const first = tool.fields[0][0];
    if (!String(v[first]).trim()) return setErr("Fill the first field.");
    if (!spend(1)) return setErr("Out of credits for today.");

    setErr(""); setBusy(true); setItems(null);
    try {
      const raw = await callClaude({
        useSearch: !!tool.search,
        system: "You are a sharp content strategist. Specific over clever. No em-dashes. Reply with JSON only, no code fences.",
        user: tool.ask(v),
      });
      const out = parseJSON(raw).items || [];
      setItems(out);
      save({ tool: tool.name, title: String(v[first]).slice(0, 50), body: out.join("\n\n"), channel: "x" });
    } catch (e) {
      setErr(e.message || "Generation failed.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <Split
      left={
        <>
          <button type="button" onClick={back} className="text-xs mb-5 flex items-center gap-1.5" style={{ color: c.mute }}>
            ← All tools
          </button>
          <ToolHead icon={tool.icon} col={c.accent} title={tool.name} sub={tool.desc} />
          <ErrorBar msg={err} />

          {tool.fields.map(([key, label, type, opts]) => (
            <Field key={key} label={label}>
              {type === "area" ? (
                <Area value={v[key]} onChange={x => setV({ ...v, [key]: x })} />
              ) : type === "chips" ? (
                <Chips options={opts} value={v[key]} onChange={x => setV({ ...v, [key]: x })} />
              ) : (
                <Input value={v[key]} onChange={x => setV({ ...v, [key]: x })} />
              )}
            </Field>
          ))}

          <Btn full onClick={run} disabled={busy} icon={busy ? Loader2 : Sparkles}>{busy ? "Generating" : "Generate"}</Btn>
        </>
      }
      right={
        !items && !busy ? (
          <Empty icon={tool.icon} title={tool.name} body={tool.desc} />
        ) : busy ? (
          <Working label="Generating" />
        ) : (
          <Panel>
            <div className="flex items-center justify-between mb-4">
              <Eyebrow>{items.length} RESULTS</Eyebrow>
              <CopyBtn text={items.join("\n\n")} />
            </div>
            <div className="space-y-3.5">
              {items.map((x, i) => (
                <div key={i} className="flex gap-3" style={{ paddingTop: i ? 14 : 0, borderTop: i ? `1px solid ${c.line}` : "none" }}>
                  <span style={{ fontFamily: MONO, fontSize: 11, color: c.faint }}>{String(i + 1).padStart(2, "0")}</span>
                  <div className="text-xs leading-relaxed whitespace-pre-wrap flex-1" style={{ color: c.mute }}>{x}</div>
                  <CopyBtn text={x} />
                </div>
              ))}
            </div>
          </Panel>
        )
      }
    />
  );
}
