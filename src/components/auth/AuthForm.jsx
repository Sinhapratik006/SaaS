"use client";

import { useState } from "react";
import { useUI } from "@/context/WorkspaceProvider";
import { MONO } from "@/lib/theme";
import { Btn, Field, Input } from "@/components/ui";
import AuthShell from "./AuthShell";

/**
 * Local-only sign in. Swap onDone for a real auth call (NextAuth, Clerk,
 * Supabase) when you wire a backend; nothing else on this screen changes.
 */
export default function AuthForm({ initialMode = "signup", onDone }) {
  const { c } = useUI();
  const [mode, setMode] = useState(initialMode);
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [sent, setSent] = useState(false);

  if (mode === "reset") {
    return (
      <AuthShell title="Reset your password" sub="We'll email you a link to set a new one.">
        <Field label="Email"><Input value={email} onChange={setEmail} placeholder="you@studio.com" /></Field>
        <Btn full onClick={() => setSent(true)}>{sent ? "Link sent" : "Send reset link"}</Btn>
        <button type="button" onClick={() => setMode("login")} className="w-full mt-4 text-xs" style={{ color: c.mute }}>
          Back to sign in
        </button>
      </AuthShell>
    );
  }

  return (
    <AuthShell
      title={mode === "signup" ? "Create your workspace" : "Welcome back"}
      sub={mode === "signup" ? "10 free credits every day, no card." : "Pick up where you left off."}
    >
      <Btn variant="ghost" full onClick={() => onDone({ name: "Ansh", email: "ansh@groundswell.app" })}>
        <span style={{ fontWeight: 600, fontSize: 13 }}>G</span> Continue with Google
      </Btn>

      <div className="flex items-center gap-3 my-5">
        <div className="flex-1 h-px" style={{ background: c.line }} />
        <span style={{ fontFamily: MONO, fontSize: 10, color: c.faint }}>OR</span>
        <div className="flex-1 h-px" style={{ background: c.line }} />
      </div>

      <Field label="Email"><Input value={email} onChange={setEmail} placeholder="you@studio.com" /></Field>
      <Field
        label="Password"
        hint={mode === "login"
          ? <button type="button" onClick={() => setMode("reset")} style={{ color: c.accent }}>Forgot?</button>
          : "8+ characters"}
      >
        <Input type="password" value={pw} onChange={setPw} placeholder="••••••••" />
      </Field>

      <Btn full onClick={() => onDone({ name: email.split("@")[0] || "Creator", email: email || "you@studio.com" })}>
        {mode === "signup" ? "Create account" : "Sign in"}
      </Btn>

      <button
        type="button"
        onClick={() => setMode(mode === "signup" ? "login" : "signup")}
        className="w-full mt-4 text-xs"
        style={{ color: c.mute }}
      >
        {mode === "signup" ? "Already have an account? Sign in" : "New here? Create an account"}
      </button>
    </AuthShell>
  );
}
