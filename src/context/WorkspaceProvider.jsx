"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { T } from "@/lib/theme";
import { DAILY_CREDITS } from "@/lib/content";

const STORE_KEY = "groundswell:v1";
const Ctx = createContext(null);

export const useUI = () => {
  const value = useContext(Ctx);
  if (!value) throw new Error("useUI must be used inside <WorkspaceProvider>");
  return value;
};

const today = () => new Date().toISOString().slice(0, 10);

const EMPTY = {
  dark: true,
  user: null,
  credits: DAILY_CREDITS,
  creditDay: today(),
  premium: false,
  history: [],
};

function read() {
  if (typeof window === "undefined") return EMPTY;
  try {
    const raw = window.localStorage.getItem(STORE_KEY);
    if (!raw) return EMPTY;
    const saved = { ...EMPTY, ...JSON.parse(raw) };
    // Credits reset at midnight, which is what the pricing copy promises.
    if (saved.creditDay !== today()) {
      saved.credits = DAILY_CREDITS;
      saved.creditDay = today();
    }
    return saved;
  } catch {
    return EMPTY;
  }
}

export function WorkspaceProvider({ children }) {
  const [state, setState] = useState(EMPTY);
  const [hydrated, setHydrated] = useState(false);
  const [upgrade, setUpgrade] = useState(false);

  useEffect(() => {
    setState(read());
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORE_KEY, JSON.stringify(state));
    } catch {
      /* storage full or blocked; the app still works for this session */
    }
  }, [state, hydrated]);

  const c = state.dark ? T.dark : T.light;

  // Keeps the page background right during overscroll and before paint.
  useEffect(() => {
    document.documentElement.style.background = c.bg;
    document.documentElement.style.colorScheme = state.dark ? "dark" : "light";
  }, [c.bg, state.dark]);

  const patch = useCallback(next => setState(s => ({ ...s, ...next })), []);

  const setDark = useCallback(v => setState(s => ({ ...s, dark: typeof v === "function" ? v(s.dark) : v })), []);
  const setPremium = useCallback(v => setState(s => ({ ...s, premium: typeof v === "function" ? v(s.premium) : v })), []);
  const setUser = useCallback(user => setState(s => ({ ...s, user })), []);
  const signOut = useCallback(() => setState(s => ({ ...s, user: null })), []);

  /** Returns false and opens the upgrade modal when the day's credits run out. */
  const spend = useCallback(n => {
    let ok = true;
    setState(s => {
      if (s.premium) return s;
      if (s.credits < n) { ok = false; return s; }
      return { ...s, credits: s.credits - n };
    });
    if (!ok) setUpgrade(true);
    return ok;
  }, []);

  const save = useCallback(item => {
    setState(s => ({
      ...s,
      history: [
        {
          id: Math.random().toString(36).slice(2),
          at: new Date().toLocaleString("en-GB", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" }),
          starred: false,
          ...item,
        },
        ...s.history,
      ].slice(0, 60),
    }));
  }, []);

  const toggleStar = useCallback(id => {
    setState(s => ({ ...s, history: s.history.map(x => (x.id === id ? { ...x, starred: !x.starred } : x)) }));
  }, []);

  const remove = useCallback(id => {
    setState(s => ({ ...s, history: s.history.filter(x => x.id !== id) }));
  }, []);

  const value = useMemo(() => ({
    c,
    dark: state.dark,
    setDark,
    user: state.user,
    setUser,
    signOut,
    credits: state.credits,
    premium: state.premium,
    setPremium,
    history: state.history,
    spend,
    save,
    toggleStar,
    remove,
    upgrade,
    setUpgrade,
    hydrated,
    patch,
  }), [c, state, setDark, setUser, signOut, setPremium, spend, save, toggleStar, remove, upgrade, hydrated, patch]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
