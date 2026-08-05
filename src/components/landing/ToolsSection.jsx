"use client";

import { Youtube, MessageSquare, Linkedin } from "lucide-react";
import { useUI } from "@/context/WorkspaceProvider";
import { CHANNEL } from "@/lib/theme";
import { SMALL_TOOL_NAMES } from "@/lib/content";
import { Panel, Eyebrow } from "@/components/ui";

const CORE = [
  { icon: Youtube, col: CHANNEL.youtube, t: "Channel analyzer", d: "Paste a channel URL. Get niche, upload rhythm, title and thumbnail patterns, SEO gaps, competitor read, and a 30-day plan with titles, descriptions and tags written for you." },
  { icon: MessageSquare, col: CHANNEL.reddit, t: "Reddit drafts", d: "Pick a sub, pick a tone, get numbered takes that match how that community writes. Promotional mode keeps the disclosure line in and flags rule risks before you post." },
  { icon: Linkedin, col: CHANNEL.linkedin, t: "Cold DMs", d: "Openers built from one real detail about the person, plus follow-ups, reply suggestions, a spam-risk read and a personalization score." },
];

export default function ToolsSection() {
  const { c } = useUI();
  return (
    <section className="max-w-6xl mx-auto px-6 py-16" style={{ borderTop: `1px solid ${c.line}` }}>
      <Eyebrow>THREE CORE TOOLS, TWELVE SMALL ONES</Eyebrow>
      <h2 className="mt-3 mb-10 text-2xl font-semibold tracking-tight">Built for the three places creators actually get found</h2>

      <div className="grid md:grid-cols-3 gap-4">
        {CORE.map(x => (
          <Panel key={x.t}>
            <x.icon size={18} style={{ color: x.col }} />
            <div className="mt-4 font-medium text-sm">{x.t}</div>
            <p className="mt-2 text-xs leading-relaxed" style={{ color: c.mute }}>{x.d}</p>
          </Panel>
        ))}
      </div>

      <div className="mt-4 grid sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
        {SMALL_TOOL_NAMES.map(x => (
          <div key={x} className="rounded-lg px-3 py-2.5 text-xs" style={{ background: c.panel, border: `1px solid ${c.line}`, color: c.mute }}>{x}</div>
        ))}
      </div>
    </section>
  );
}
