"use client";

import { Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useUI } from "@/context/WorkspaceProvider";
import AuthForm from "@/components/auth/AuthForm";

function AuthScreen() {
  const { setUser } = useUI();
  const router = useRouter();
  const params = useSearchParams();
  const mode = params.get("mode") === "login" ? "login" : "signup";

  return (
    <AuthForm
      initialMode={mode}
      onDone={u => {
        setUser(u);
        router.push("/dashboard");
      }}
    />
  );
}

export default function AuthPage() {
  return (
    <Suspense fallback={null}>
      <AuthScreen />
    </Suspense>
  );
}
