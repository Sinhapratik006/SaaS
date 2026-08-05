"use client";

import { useState } from "react";
import { MessageSquare, Loader2, Sparkles } from "lucide-react";
import { useUI } from "@/context/WorkspaceProvider";
import { callClaude, parseJSON } from "@/lib/claude";
import { diagnose } from "@/lib/diagnostics";
import { CHANNEL, MONO } from "@/lib/theme";
import { SUBS, TONES } from "@/lib/content";
import Split from "@/components/layout/Split";
import ToolHead from "@/components/layout/ToolHead";
import {
  Btn, Field, Input, Area, Chips, Meter, Panel, Eyebrow, CopyBtn, Empty, ErrorBar, Toggle, Working,
} from "@/components/ui";

export default function RedditTool() {
  const { c, spend, save } = useUI();
  const [sub, setSub] = useState("r/SaaS");
  const [topic, setTopic] = useState("");
  const [tone, setTone] = useState("Storytelling");
  const [promo, setPromo] = useState(false);
  const [product, setProduct] = useState("");
  const [cta, setCta] = useState(false);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [res, setRes] = useState(null);

  async function run() {
    if (!topic.trim()) return setErr("Tell it what the post is about.");
    if (!spend(1)) return setErr("Out of credits for today.");

    setErr(""); setBusy(true); setRes(null);
    try {
      const raw = await callClaude({
        system: `You write Reddit posts the way an experienced member of the community writes them. Rules you never break: no em-dashes, no marketing voice, no "in today's world" openers, vary sentence length, use contractions, admit at least one thing that went wrong. ${
          promo
            ? "This post mentions a product the author built, so it must open with a plain one-line disclosure of affiliation and must be useful even to someone who never clicks anything."
            : "This post is not promotional. Do not mention any product."
        } Reply with JSON only, no code fences.`,
        user: `Subreddit: ${sub}
Topic: ${topic}
Tone: ${tone}
${promo ? `Product being disclosed: ${product || "the author's own tool"}` : ""}
${cta ? "End with a soft question that invites replies." : "No call to action."}

Return JSON:
{"subredditRead":"2 sentences on how this sub actually writes and what gets removed there",
"ruleRisks":["2 specific things that could get this post pulled in this sub"],
"takes":[{"title":"","body":"3 to 6 short paragraphs, plain text, no markdown headers","why":"one line on the angle"}]}
Give 3 takes with genuinely different angles.`,
      });

      const r = parseJSON(raw);
      // Scoring happens here, locally, on whatever the model returned.
      r.takes = (r.takes || []).map(t => ({ ...t, diag: diagnose(`${t.title}\n${t.body}`) }));
      setRes(r);

      save({
        tool: "Reddit post",
        title: `${sub} · ${topic.slice(0, 40)}`,
        body: r.takes.map(t => `${t.title}\n\n${t.body}`).join("\n\n---\n\n"),
        channel: "reddit",
      });
    } catch (e) {
      setErr(e.message || "Generation failed. Try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <Split
      left={
        <>
          <ToolHead icon={MessageSquare} col={CHANNEL.reddit} title="Reddit drafts" sub="Three takes, each scored on how human it reads. 1 credit." />
          <ErrorBar msg={err} />

          <Field label="Subreddit"><Input value={sub} onChange={setSub} placeholder="r/SaaS" mono /></Field>
          <div className="flex flex-wrap gap-1.5 mb-4 -mt-2">
            {SUBS.map(s => (
              <button
                key={s}
                type="button"
                onClick={() => setSub(s)}
                className="px-2 py-1 rounded text-[11px]"
                style={{ fontFamily: MONO, color: sub === s ? c.accent : c.faint, border: `1px solid ${sub === s ? c.accentSoft : c.line}` }}
              >
                {s}
              </button>
            ))}
          </div>

          <Field label="What happened / what you want to say">
            <Area value={topic} onChange={setTopic} placeholder="Spent 6 months building a feature nobody used. Want to write about how I found out." />
          </Field>
          <Field label="Tone"><Chips options={TONES} value={tone} onChange={setTone} /></Field>

          <div className="rounded-lg p-3.5 mb-4" style={{ background: c.panel2, border: `1px solid ${c.line}` }}>
            <Toggle on={promo} set={setPromo} label="Mentions my product" />
            {promo && (
              <>
                <div className="mt-3"><Input value={product} onChange={setProduct} placeholder="Product name and what it does" /></div>
                <p className="mt-2.5 text-[11px] leading-relaxed" style={{ color: c.faint }}>
                  Affiliation gets disclosed in the first line. Most subs remove undisclosed promo, and readers spot it anyway.
                </p>
              </>
            )}
            <div className="mt-3 pt-3" style={{ borderTop: `1px solid ${c.line}` }}>
              <Toggle on={cta} set={setCta} label="End with a question" />
            </div>
          </div>

          <Btn full onClick={run} disabled={busy} icon={busy ? Loader2 : Sparkles}>{busy ? "Writing" : "Write 3 takes"}</Btn>
        </>
      }
      right={
        !res && !busy ? (
          <Empty icon={MessageSquare} title="No drafts yet" body="Pick a sub and describe what happened. The more specific the raw material, the less it reads like a bot." />
        ) : busy ? (
          <Working label="Reading the sub and drafting" />
        ) : (
          <div className="space-y-4">
            <Panel>
              <Eyebrow>HOW {sub.toUpperCase()} WRITES</Eyebrow>
              <p className="mt-2.5 text-xs leading-relaxed" style={{ color: c.mute }}>{res.subredditRead}</p>
              <div className="mt-4 pt-4" style={{ borderTop: `1px solid ${c.line}` }}>
                <Eyebrow>WHAT COULD GET IT PULLED</Eyebrow>
                <ul className="mt-2.5 space-y-2">
                  {(res.ruleRisks || []).map((r, i) => (
                    <li key={i} className="flex gap-2 text-xs" style={{ color: c.mute }}>
                      <span className="w-1 h-1 rounded-full mt-1.5 flex-shrink-0" style={{ background: c.warn }} />
                      {r}
                    </li>
                  ))}
                </ul>
              </div>
            </Panel>

            {res.takes.map((t, i) => (
              <Panel key={i}>
                <div className="flex items-center justify-between mb-3">
                  <Eyebrow>TAKE {String(i + 1).padStart(2, "0")} · {t.why?.slice(0, 44)}</Eyebrow>
                  <CopyBtn text={`${t.title}\n\n${t.body}`} />
                </div>
                <div className="text-sm font-medium mb-2.5">{t.title}</div>
                <div className="text-xs leading-relaxed whitespace-pre-wrap mb-5" style={{ color: c.mute }}>{t.body}</div>

                <div className="pt-4" style={{ borderTop: `1px solid ${c.line}` }}>
                  <Meter value={t.diag.score} label="Reads human" />
                  <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1" style={{ fontFamily: MONO, fontSize: 10, color: c.faint }}>
                    <span>WORDS {t.diag.stats.words}</span>
                    <span>AVG SENT {t.diag.stats.avg}</span>
                    <span>BURSTINESS {t.diag.stats.burstiness}</span>
                    <span>TELLS {t.diag.stats.tells}</span>
                  </div>
                  <ul className="mt-3 space-y-1.5">
                    {t.diag.notes.map((n, k) => (
                      <li key={k} className="text-[11px]" style={{ color: c.mute }}>· {n}</li>
                    ))}
                  </ul>
                </div>
              </Panel>
            ))}
          </div>
        )
      }
    />
  );
}
