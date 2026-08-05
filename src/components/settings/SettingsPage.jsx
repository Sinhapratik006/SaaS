"use client";

import { useState } from "react";
import { useUI } from "@/context/WorkspaceProvider";
import { Btn, Field, Input, Panel, Eyebrow, Toggle } from "@/components/ui";

export default function SettingsPage() {
  const { c, user, setUser, dark, setDark, premium, setPremium, setUpgrade } = useUI();
  const [name, setName] = useState(user?.name || "");
  const [saved, setSaved] = useState(false);

  function saveName() {
    setUser({ ...(user || {}), name });
    setSaved(true);
    setTimeout(() => setSaved(false), 1600);
  }

  return (
    <div className="p-6 md:p-8 max-w-2xl">
      <Eyebrow>SETTINGS</Eyebrow>
      <h2 className="mt-2 mb-6 text-xl font-semibold tracking-tight">Account</h2>

      <Panel className="mb-4">
        <Field label="Display name"><Input value={name} onChange={setName} /></Field>
        <Field label="Email"><Input value={user?.email || ""} readOnly /></Field>
        <Btn size="sm" onClick={saveName}>{saved ? "Saved" : "Save changes"}</Btn>
      </Panel>

      <Panel className="mb-4">
        <Eyebrow>APPEARANCE</Eyebrow>
        <div className="mt-4"><Toggle on={dark} set={setDark} label="Dark mode" /></div>
      </Panel>

      <Panel>
        <Eyebrow>BILLING</Eyebrow>
        <div className="mt-3 flex items-center justify-between gap-4">
          <div>
            <div className="text-sm font-medium">{premium ? "Premium · $24/mo" : "Free plan"}</div>
            <div className="text-xs mt-0.5" style={{ color: c.mute }}>
              {premium ? "Renews monthly through Dodo Payments" : "10 credits a day, resets at midnight"}
            </div>
          </div>
          {premium
            ? <Btn variant="ghost" size="sm" onClick={() => setPremium(false)}>Cancel plan</Btn>
            : <Btn size="sm" onClick={() => setUpgrade(true)}>Upgrade</Btn>}
        </div>
      </Panel>
    </div>
  );
}
