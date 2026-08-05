"use client";

import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { useUI } from "@/context/WorkspaceProvider";
import { MONO } from "@/lib/theme";
import { Btn, Panel, Eyebrow, Meter } from "@/components/ui";

export default function Hero() {
  const { c } = useUI();
  const router = useRouter();

  return (
    <section className="max-w-6xl mx-auto px-6 pt-20 pb-16 grid lg:grid-cols-[1.05fr_1fr] gap-14 items-center">
      <div>
        <Eyebrow>FOR CREATORS WHO POST WHERE PEOPLE ARGUE BACK</Eyebrow>
        <h1 className="mt-5 font-semibold tracking-tight leading-[1.03]" style={{ fontSize: "clamp(2.4rem,5.2vw,3.9rem)" }}>
          Write like a person.<br />
          <span style={{ color: c.mute }}>Grow like a channel.</span>
        </h1>
        <p className="mt-5 text-base leading-relaxed max-w-md" style={{ color: c.mute }}>
          Groundswell analyzes your YouTube channel, drafts Reddit posts that survive a skeptical sub, and writes LinkedIn openers people actually answer. Every draft ships with a diagnostic, not a compliment.
        </p>
        <div className="mt-8 flex flex-wrap gap-2.5">
          <Btn size="lg" onClick={() => router.push("/auth")} icon={ArrowRight}>Start free, 10 credits a day</Btn>
          <Btn size="lg" variant="ghost" onClick={() => router.push("/auth")}>See the tools</Btn>
        </div>
        <div className="mt-6 flex items-center gap-5" style={{ fontFamily: MONO, fontSize: 11, color: c.faint }}>
          <span>NO CARD REQUIRED</span><span>·</span><span>CANCEL ANYTIME</span>
        </div>
      </div>

      {/* The thesis is the draft itself, so the hero shows a scored one. */}
      <Panel className="shadow-2xl">
        <div className="flex items-center justify-between mb-4">
          <Eyebrow>TAKE 02 · r/SaaS · STORY</Eyebrow>
          <span className="px-2 py-0.5 rounded text-[10px]" style={{ fontFamily: MONO, background: c.accentSoft, color: c.accent }}>DRAFT</span>
        </div>
        <div className="text-sm font-medium mb-2">We rebuilt onboarding three times before anyone finished it</div>
        <p className="text-xs leading-relaxed mb-5" style={{ color: c.mute }}>
          First version had 9 steps. Nobody made it past 4, and I kept telling myself the data was noisy. It wasn&apos;t. Here&apos;s what the third attempt looks like and the two things that actually moved completion…
        </p>
        <div className="space-y-3.5 pt-4" style={{ borderTop: `1px solid ${c.line}` }}>
          <Meter value={88} label="Reads human" />
          <div className="grid grid-cols-3 gap-3">
            {[["WORDS", "184"], ["BURSTINESS", "0.61"], ["TELLS", "0"]].map(([k, v]) => (
              <div key={k}>
                <div style={{ fontFamily: MONO, fontSize: 9, letterSpacing: "0.08em", color: c.faint }}>{k}</div>
                <div style={{ fontFamily: MONO, fontSize: 14 }}>{v}</div>
              </div>
            ))}
          </div>
        </div>
      </Panel>
    </section>
  );
}
