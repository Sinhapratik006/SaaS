"use client";

import { useRouter } from "next/navigation";
import { Check } from "lucide-react";
import { useUI } from "@/context/WorkspaceProvider";
import { MONO } from "@/lib/theme";
import { FREE_FEATURES, PREMIUM_FEATURES } from "@/lib/content";
import { Btn, Panel, Eyebrow } from "@/components/ui";

export default function Pricing() {
  const { c } = useUI();
  const router = useRouter();

  return (
    <section className="max-w-4xl mx-auto px-6 py-16" style={{ borderTop: `1px solid ${c.line}` }} id="pricing">
      <Eyebrow>PRICING</Eyebrow>
      <h2 className="mt-3 mb-10 text-2xl font-semibold tracking-tight">Start free. Upgrade when the free credits stop being enough.</h2>

      <div className="grid md:grid-cols-2 gap-4">
        <Panel>
          <div className="font-medium">Free</div>
          <div className="mt-2 mb-1 text-3xl font-semibold tracking-tight">$0</div>
          <div className="text-xs mb-6" style={{ color: c.faint }}>forever</div>
          <ul className="space-y-2.5 text-xs" style={{ color: c.mute }}>
            {FREE_FEATURES.map(i => (
              <li key={i} className="flex gap-2"><Check size={13} style={{ color: c.faint, flexShrink: 0, marginTop: 1 }} />{i}</li>
            ))}
          </ul>
          <div className="mt-6"><Btn variant="ghost" full onClick={() => router.push("/auth")}>Start free</Btn></div>
        </Panel>

        <Panel>
          <div className="flex items-center justify-between">
            <div className="font-medium">Premium</div>
            <span className="px-2 py-0.5 rounded text-[10px]" style={{ fontFamily: MONO, background: c.accentSoft, color: c.accent }}>MOST PICKED</span>
          </div>
          <div className="mt-2 mb-1 text-3xl font-semibold tracking-tight">
            $24<span className="text-base font-normal" style={{ color: c.mute }}>/mo</span>
          </div>
          <div className="text-xs mb-6" style={{ color: c.faint }}>billed monthly, cancel anytime</div>
          <ul className="space-y-2.5 text-xs" style={{ color: c.mute }}>
            {PREMIUM_FEATURES.map(i => (
              <li key={i} className="flex gap-2"><Check size={13} style={{ color: c.accent, flexShrink: 0, marginTop: 1 }} />{i}</li>
            ))}
          </ul>
          <div className="mt-6"><Btn full onClick={() => router.push("/auth")}>Go Premium</Btn></div>
          <div className="mt-3 text-center" style={{ fontFamily: MONO, fontSize: 10, color: c.faint }}>SECURE CHECKOUT VIA DODO PAYMENTS</div>
        </Panel>
      </div>
    </section>
  );
}
