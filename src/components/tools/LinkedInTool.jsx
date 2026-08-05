"use client";

import { useState } from "react";
import { Linkedin, Loader2, PenLine } from "lucide-react";
import { useUI } from "@/context/WorkspaceProvider";
import { callClaude, parseJSON } from "@/lib/claude";
import { dmCheck } from "@/lib/diagnostics";
import { CHANNEL, MONO } from "@/lib/theme";
import { GOALS, DM_TONES } from "@/lib/content";
import Split from "@/components/layout/Split";
import ToolHead from "@/components/layout/ToolHead";
import {
  Btn, Field, Input, Area, Chips, Meter, Panel, Eyebrow, CopyBtn, Empty, ErrorBar, Working,
} from "@/components/ui";

export default function LinkedInTool() {
  const { c, spend, save } = useUI();
  const [r, setR] = useState({ name: "", role: "", company: "", detail: "" });
  const [goal, setGoal] = useState("Sales");
  const [tone, setTone] = useState("Short");
  const [me, setMe] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [out, setOut] = useState(null);

  async function run() {
    if (!r.name.trim() || !r.detail.trim()) return setErr("Name and one real detail are the two fields that matter. Fill both.");
    if (!spend(1)) return setErr("Out of credits for today.");

    setErr(""); setBusy(true); setOut(null);
    try {
      const raw = await callClaude({
        system: "You write LinkedIn first messages that get replies. Under 80 words unless the tone says otherwise. No em-dashes. No 'I hope this finds you well'. No link and no calendar request in message one. Open with the specific detail, not with the sender. Reply with JSON only, no code fences.",
        user: `Recipient: ${r.name}, ${r.role} at ${r.company}
Real detail to open with: ${r.detail}
Sender context: ${me || "a founder reaching out"}
Goal: ${goal}
Tone: ${tone}

Return JSON:
{"openers":[{"text":"","angle":"one line"}],
"followUps":[{"whenDays":3,"text":""},{"whenDays":8,"text":""}],
"replies":[{"scenario":"they say they're not interested","text":""},{"scenario":"they ask what it costs","text":""},{"scenario":"they go quiet after replying once","text":""}]}
Give 3 openers with different angles.`,
      });

      const o = parseJSON(raw);
      o.openers = (o.openers || []).map(x => ({ ...x, chk: dmCheck(x.text, r) }));
      setOut(o);

      save({
        tool: "LinkedIn DM",
        title: `${r.name} · ${goal}`,
        body: o.openers.map(x => x.text).join("\n\n---\n\n"),
        channel: "linkedin",
      });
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
          <ToolHead icon={Linkedin} col={CHANNEL.linkedin} title="Cold DMs" sub="Openers, follow-ups, and replies for when they push back. 1 credit." />
          <ErrorBar msg={err} />

          <div className="grid grid-cols-2 gap-3">
            <Field label="Name"><Input value={r.name} onChange={v => setR({ ...r, name: v })} placeholder="Priya Nair" /></Field>
            <Field label="Role"><Input value={r.role} onChange={v => setR({ ...r, role: v })} placeholder="Head of Growth" /></Field>
          </div>
          <Field label="Company"><Input value={r.company} onChange={v => setR({ ...r, company: v })} placeholder="Northwind" /></Field>
          <Field label="One real detail" hint="the whole message hangs on this">
            <Area
              rows={3}
              value={r.detail}
              onChange={v => setR({ ...r, detail: v })}
              placeholder="Posted last week about killing their SDR team and moving everything to founder-led sales."
            />
          </Field>
          <Field label="Who you are"><Input value={me} onChange={setMe} placeholder="I run a 4-person Reddit marketing studio" /></Field>
          <Field label="Goal"><Chips options={GOALS} value={goal} onChange={setGoal} /></Field>
          <Field label="Tone"><Chips options={DM_TONES} value={tone} onChange={setTone} /></Field>

          <Btn full onClick={run} disabled={busy} icon={busy ? Loader2 : PenLine}>{busy ? "Writing" : "Write the outreach"}</Btn>
        </>
      }
      right={
        !out && !busy ? (
          <Empty icon={Linkedin} title="No messages yet" body="The detail field is what separates a reply from a delete. Paste something they actually said or shipped." />
        ) : busy ? (
          <Working label="Writing openers" />
        ) : (
          <div className="space-y-4">
            {out.openers.map((o, i) => (
              <Panel key={i}>
                <div className="flex items-center justify-between mb-3">
                  <Eyebrow>OPENER {String(i + 1).padStart(2, "0")} · {o.angle}</Eyebrow>
                  <CopyBtn text={o.text} />
                </div>
                <div className="text-xs leading-relaxed whitespace-pre-wrap" style={{ color: c.text }}>{o.text}</div>
                <div className="mt-5 pt-4 grid sm:grid-cols-2 gap-5" style={{ borderTop: `1px solid ${c.line}` }}>
                  <Meter value={o.chk.personal} label="Personalization" />
                  <Meter value={o.chk.risk} label="Spam risk" invert />
                </div>
                {!!o.chk.flags.length && (
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {o.chk.flags.map(f => (
                      <span key={f} className="px-2 py-0.5 rounded text-[10px]" style={{ fontFamily: MONO, color: c.warn, border: `1px solid ${c.line}` }}>{f}</span>
                    ))}
                  </div>
                )}
              </Panel>
            ))}

            <Panel>
              <Eyebrow>IF THEY DON&apos;T ANSWER</Eyebrow>
              <div className="mt-4 space-y-4">
                {(out.followUps || []).map((f, i) => (
                  <div key={i} className="flex gap-3.5">
                    <span style={{ fontFamily: MONO, fontSize: 10, color: c.accent, minWidth: 40 }}>DAY {f.whenDays}</span>
                    <div className="text-xs leading-relaxed flex-1" style={{ color: c.mute }}>{f.text}</div>
                    <CopyBtn text={f.text} />
                  </div>
                ))}
              </div>
            </Panel>

            <Panel>
              <Eyebrow>IF THEY PUSH BACK</Eyebrow>
              <div className="mt-4 space-y-4">
                {(out.replies || []).map((f, i) => (
                  <div key={i} style={{ paddingTop: i ? 14 : 0, borderTop: i ? `1px solid ${c.line}` : "none" }}>
                    <div className="text-[11px] mb-1.5" style={{ color: c.faint }}>{f.scenario}</div>
                    <div className="text-xs leading-relaxed" style={{ color: c.mute }}>{f.text}</div>
                  </div>
                ))}
              </div>
            </Panel>
          </div>
        )
      }
    />
  );
}
