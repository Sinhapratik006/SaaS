"use client";

import { useEffect, useState } from "react";
import { Check, X } from "lucide-react";
import { useUI } from "@/context/WorkspaceProvider";
import { MONO } from "@/lib/theme";
import { UPGRADE_FEATURES } from "@/lib/content";
import { Btn, Eyebrow } from "@/components/ui";

export default function UpgradeModal() {
  const { c, upgrade, setUpgrade, setPremium } = useUI();
  const [step, setStep] = useState("plan");

  useEffect(() => {
    if (!upgrade) setStep("plan");
  }, [upgrade]);

  useEffect(() => {
    if (!upgrade) return;
    const onKey = e => e.key === "Escape" && setUpgrade(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [upgrade, setUpgrade]);

  if (!upgrade) return null;
  const close = () => setUpgrade(false);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-5"
      style={{ background: "rgba(0,0,0,0.6)" }}
      onClick={close}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="w-full max-w-md rounded-xl p-6"
        style={{ background: c.panel, border: `1px solid ${c.line}`, color: c.text }}
        onClick={e => e.stopPropagation()}
      >
        <div className="flex items-start justify-between mb-5">
          <div>
            <Eyebrow>GROUNDSWELL PREMIUM</Eyebrow>
            <div className="mt-2 text-2xl font-semibold tracking-tight">
              $24<span className="text-sm font-normal" style={{ color: c.mute }}>/month</span>
            </div>
          </div>
          <button type="button" onClick={close} style={{ color: c.faint }} aria-label="Close"><X size={16} /></button>
        </div>

        {step === "plan" ? (
          <>
            <ul className="space-y-2.5 text-xs mb-6" style={{ color: c.mute }}>
              {UPGRADE_FEATURES.map(i => (
                <li key={i} className="flex gap-2"><Check size={13} style={{ color: c.accent, flexShrink: 0, marginTop: 1 }} />{i}</li>
              ))}
            </ul>
            <Btn full onClick={() => setStep("pay")}>Continue to checkout</Btn>
            <div className="mt-3 text-center" style={{ fontFamily: MONO, fontSize: 10, color: c.faint }}>DODO PAYMENTS · CANCEL ANYTIME</div>
          </>
        ) : (
          <>
            <div className="rounded-lg p-4 mb-4" style={{ background: c.panel2, border: `1px solid ${c.line}` }}>
              <div style={{ fontFamily: MONO, fontSize: 10, color: c.faint }}>HOSTED CHECKOUT</div>
              <p className="mt-2 text-xs leading-relaxed" style={{ color: c.mute }}>
                In the shipped app this hands off to a Dodo Payments checkout session and the plan flips when the subscription webhook lands. Nothing is charged here.
              </p>
            </div>
            <Btn full onClick={() => { setPremium(true); close(); }}>Simulate successful payment</Btn>
          </>
        )}
      </div>
    </div>
  );
}
