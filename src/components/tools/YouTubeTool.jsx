"use client";

import { useState } from "react";
import { Youtube, Loader2, Search, Lock } from "lucide-react";
import { useUI } from "@/context/WorkspaceProvider";
import { callClaude, parseJSON } from "@/lib/claude";
import { CHANNEL, MONO, SANS } from "@/lib/theme";
import { YT_GOALS } from "@/lib/content";
import Split from "@/components/layout/Split";
import ToolHead from "@/components/layout/ToolHead";
import {
  Btn, Field, Input, Chips, Meter, Panel, Eyebrow, CopyBtn, Empty, ErrorBar, Working, ListCard,
} from "@/components/ui";

export default function YouTubeTool() {
  const { c, spend, save, premium } = useUI();
  const [url, setUrl] = useState("");
  const [goal, setGoal] = useState(YT_GOALS[0]);
  const [busy, setBusy] = useState("");
  const [err, setErr] = useState("");
  const [profile, setProfile] = useState(null);
  const [plan, setPlan] = useState(null);

  async function run() {
    if (!url.trim()) return setErr("Paste a channel URL or @handle first.");
    if (!spend(3)) return setErr("Out of credits for today. Premium removes the cap.");

    setErr(""); setProfile(null); setPlan(null);
    try {
      setBusy("Reading the channel");
      const raw = await callClaude({
        useSearch: true,
        system: "You are a YouTube growth analyst. Research the channel on the web before answering. Never invent subscriber counts, view counts or dates: if a figure is not visible in your research, write \"not visible\" instead. Reply with JSON only, no prose, no code fences.",
        user: `Research this YouTube channel: ${url}

Return JSON exactly in this shape:
{"channel":"","handle":"","niche":"","positioning":"one sentence on how they're currently perceived","confidence":"high|medium|low, how much real data you found",
"strengths":["3 specific observations"],"weaknesses":["3 specific fixable problems"],
"consistency":{"read":"what their upload rhythm looks like","verdict":"one line"},
"titles":{"pattern":"the pattern their titles follow","fix":"the change that would raise click-through"},
"thumbnails":{"pattern":"","fix":""},
"seoScore":0,"engagementScore":0,"scoreReason":"one line on what those two numbers are based on",
"competitors":[{"name":"","doingBetter":""}],
"opportunities":["3 growth openings"],"monetization":["3 realistic options at their size"]}`,
      });
      const p = parseJSON(raw);
      setProfile(p);

      setBusy("Building the 30-day plan");
      const raw2 = await callClaude({
        system: "You are a YouTube content strategist. Concrete and specific, no filler. Reply with JSON only, no code fences.",
        user: `Channel: ${p.channel}. Niche: ${p.niche}. Weaknesses: ${(p.weaknesses || []).join("; ")}. Goal: ${goal}.

Return JSON:
{"trending":["4 topics moving in this niche right now"],
"keywords":["8 search terms worth targeting"],
"uploadTimes":"best days and times with the reasoning in one line",
"ideas":[{"title":"packaged title under 60 chars","angle":"why it works","hook":"first 8 seconds, spoken"}],
"packaging":{"description":"a full YouTube description template for this channel with timestamps placeholder","tags":["12 tags"]},
"calendar":[{"week":1,"focus":"","posts":["2 to 3 video slots with titles"]}]}
Give 5 ideas and 4 weeks.`,
      });
      const pl = parseJSON(raw2);
      setPlan(pl);

      save({
        tool: "YouTube analyzer",
        title: p.channel || url,
        body: JSON.stringify({ profile: p, plan: pl }, null, 2),
        channel: "youtube",
      });
    } catch (e) {
      setErr(e.message || "Something broke while analyzing. Try again.");
    } finally {
      setBusy("");
    }
  }

  return (
    <Split
      left={
        <>
          <ToolHead icon={Youtube} col={CHANNEL.youtube} title="Channel analyzer" sub="Reads the public channel, then writes the plan. 3 credits." />
          <ErrorBar msg={err} />
          <Field label="Channel URL or handle"><Input value={url} onChange={setUrl} placeholder="youtube.com/@mkbhd" mono /></Field>
          <Field label="What you want next"><Chips options={YT_GOALS} value={goal} onChange={setGoal} /></Field>
          <Btn full onClick={run} disabled={!!busy} icon={busy ? Loader2 : Search}>{busy || "Analyze channel"}</Btn>
          {!premium && <div className="mt-3 text-center text-[11px]" style={{ color: c.faint }}>Competitor depth is capped on Free.</div>}
        </>
      }
      right={
        !profile && !busy ? (
          <Empty icon={Youtube} title="No analysis yet" body="Paste a channel URL. The analyzer looks it up live, so it works on channels of any size." />
        ) : busy && !profile ? (
          <Working label={busy} />
        ) : (
          <div className="space-y-4">
            <Panel>
              <div className="flex items-start justify-between gap-4 mb-4">
                <div>
                  <div className="text-lg font-semibold tracking-tight">{profile.channel}</div>
                  <div className="text-xs mt-0.5" style={{ color: c.mute }}>{profile.niche}</div>
                </div>
                <span
                  className="px-2 py-1 rounded text-[10px] whitespace-nowrap"
                  style={{ fontFamily: MONO, background: c.panel2, color: c.faint, border: `1px solid ${c.line}` }}
                >
                  CONFIDENCE {String(profile.confidence || "").toUpperCase()}
                </span>
              </div>
              <p className="text-xs leading-relaxed mb-5" style={{ color: c.mute }}>{profile.positioning}</p>
              <div className="grid sm:grid-cols-2 gap-5">
                <Meter value={Number(profile.seoScore) || 0} label="SEO" />
                <Meter value={Number(profile.engagementScore) || 0} label="Engagement" />
              </div>
              <p className="mt-3 text-[11px]" style={{ color: c.faint }}>{profile.scoreReason}</p>
            </Panel>

            <div className="grid sm:grid-cols-2 gap-4">
              <ListCard title="Working" items={profile.strengths} tone={c.good} />
              <ListCard title="Costing you views" items={profile.weaknesses} tone={c.bad} />
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <Panel>
                <Eyebrow>TITLES</Eyebrow>
                <p className="mt-2.5 text-xs" style={{ color: c.mute }}>{profile.titles?.pattern}</p>
                <p className="mt-2.5 text-xs" style={{ color: c.text }}>{profile.titles?.fix}</p>
              </Panel>
              <Panel>
                <Eyebrow>THUMBNAILS</Eyebrow>
                <p className="mt-2.5 text-xs" style={{ color: c.mute }}>{profile.thumbnails?.pattern}</p>
                <p className="mt-2.5 text-xs" style={{ color: c.text }}>{profile.thumbnails?.fix}</p>
              </Panel>
            </div>

            <Panel>
              <Eyebrow>UPLOAD RHYTHM</Eyebrow>
              <p className="mt-2.5 text-xs" style={{ color: c.mute }}>{profile.consistency?.read}</p>
              <p className="mt-2 text-xs font-medium">{profile.consistency?.verdict}</p>
              {plan?.uploadTimes && (
                <p className="mt-3 pt-3 text-xs" style={{ color: c.mute, borderTop: `1px solid ${c.line}` }}>{plan.uploadTimes}</p>
              )}
            </Panel>

            <Panel>
              <Eyebrow>COMPETITORS</Eyebrow>
              <div className="mt-3 space-y-3">
                {(profile.competitors || []).slice(0, premium ? 9 : 2).map((x, i) => (
                  <div key={i} className="flex gap-3 text-xs">
                    <span style={{ fontFamily: MONO, color: c.faint, minWidth: 22 }}>{String(i + 1).padStart(2, "0")}</span>
                    <div>
                      <span className="font-medium">{x.name}</span>
                      <span style={{ color: c.mute }}> · {x.doingBetter}</span>
                    </div>
                  </div>
                ))}
                {!premium && (profile.competitors || []).length > 2 && (
                  <div className="flex items-center gap-2 text-xs pt-1" style={{ color: c.faint }}>
                    <Lock size={12} />{profile.competitors.length - 2} more on Premium
                  </div>
                )}
              </div>
            </Panel>

            <div className="grid sm:grid-cols-2 gap-4">
              <ListCard title="Growth openings" items={profile.opportunities} />
              <ListCard title="Money" items={profile.monetization} />
            </div>

            {busy && <Working label={busy} />}

            {plan && (
              <>
                <Panel>
                  <Eyebrow>TRENDING IN THIS NICHE</Eyebrow>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {(plan.trending || []).map(t => (
                      <span key={t} className="px-2.5 py-1 rounded-md text-xs" style={{ background: c.panel2, border: `1px solid ${c.line}`, color: c.mute }}>{t}</span>
                    ))}
                  </div>
                  <div className="mt-5">
                    <Eyebrow>KEYWORDS</Eyebrow>
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {(plan.keywords || []).map(t => (
                        <span key={t} className="px-2 py-1 rounded text-[11px]" style={{ fontFamily: MONO, background: c.accentSoft, color: c.accent }}>{t}</span>
                      ))}
                    </div>
                  </div>
                </Panel>

                <Panel>
                  <div className="flex items-center justify-between mb-4">
                    <Eyebrow>VIDEO IDEAS</Eyebrow>
                    <CopyBtn text={(plan.ideas || []).map(i => i.title).join("\n")} />
                  </div>
                  <div className="space-y-4">
                    {(plan.ideas || []).map((i, n) => (
                      <div key={n} className="flex gap-3" style={{ paddingTop: n ? 14 : 0, borderTop: n ? `1px solid ${c.line}` : "none" }}>
                        <span style={{ fontFamily: MONO, fontSize: 11, color: c.faint }}>{String(n + 1).padStart(2, "0")}</span>
                        <div className="min-w-0">
                          <div className="text-sm font-medium">{i.title}</div>
                          <div className="text-xs mt-1" style={{ color: c.mute }}>{i.angle}</div>
                          <div className="text-xs mt-2 pl-3" style={{ color: c.text, borderLeft: `2px solid ${c.accent}` }}>{i.hook}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </Panel>

                <Panel>
                  <div className="flex items-center justify-between mb-3">
                    <Eyebrow>DESCRIPTION TEMPLATE</Eyebrow>
                    <CopyBtn text={plan.packaging?.description || ""} />
                  </div>
                  <pre className="text-[11px] leading-relaxed whitespace-pre-wrap" style={{ color: c.mute, fontFamily: SANS }}>
                    {plan.packaging?.description}
                  </pre>
                  <div className="mt-4 pt-4 flex flex-wrap gap-1.5" style={{ borderTop: `1px solid ${c.line}` }}>
                    {(plan.packaging?.tags || []).map(t => (
                      <span key={t} className="px-2 py-0.5 rounded text-[11px]" style={{ fontFamily: MONO, color: c.faint, border: `1px solid ${c.line}` }}>{t}</span>
                    ))}
                  </div>
                </Panel>

                <Panel>
                  <Eyebrow>NEXT 30 DAYS</Eyebrow>
                  <div className="mt-4 space-y-4">
                    {(plan.calendar || []).map(w => (
                      <div key={w.week} className="flex gap-4">
                        <div style={{ fontFamily: MONO, fontSize: 11, color: c.accent, minWidth: 46 }}>WK {w.week}</div>
                        <div className="min-w-0">
                          <div className="text-xs font-medium mb-1.5">{w.focus}</div>
                          {(w.posts || []).map((p, i) => (
                            <div key={i} className="text-xs mb-1" style={{ color: c.mute }}>· {p}</div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </Panel>
              </>
            )}
          </div>
        )
      }
    />
  );
}
