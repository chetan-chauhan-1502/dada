"use client";
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { SCRIPTS } from "./chalisa";

export type MLang = "en" | "hi";
export type Progress = {
  streak: number; last: string; beads: number; marks: number[]; read: number[];
  lastVerse: number; diyas: number; quiz: number;
};
const EMPTY: Progress = { streak: 0, last: "", beads: 0, marks: [], read: [], lastVerse: 0, diyas: 0, quiz: 0 };
const dayKey = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

type Prefs = {
  script: string; setScript: (s: string) => void;
  mlang: MLang; setMlang: (m: MLang) => void;
  dark: boolean; toggleTheme: () => void;
  progress: Progress; ready: boolean;
  /** Change progress. Any change also counts today toward the day streak. */
  update: (f: (p: Progress) => Progress) => void;
};
const Ctx = createContext<Prefs | null>(null);
const put = (k: string, v: string) => { try { localStorage.setItem(k, v); } catch {} };

export function PrefsProvider({ children }: { children: ReactNode }) {
  const [script, setScriptState] = useState("deva");
  const [mlang, setMlangState] = useState<MLang>("en");
  const [dark, setDark] = useState(false);
  const [progress, setProgress] = useState<Progress>(EMPTY);
  const [ready, setReady] = useState(false);
  const loaded = useRef(false);

  useEffect(() => {
    let s: string | null = null, m: string | null = null, t: string | null = null, p: string | null = null;
    try { s = localStorage.getItem("hc-script"); m = localStorage.getItem("hc-mlang"); t = localStorage.getItem("hc-theme"); p = localStorage.getItem("hc-progress"); } catch {}
    if (s && SCRIPTS.some((x) => x.id === s)) setScriptState(s);
    if (m === "hi") setMlangState("hi");
    if (t) document.documentElement.dataset.theme = t;
    setDark(t ? t === "dark" : matchMedia("(prefers-color-scheme: dark)").matches);
    if (p) { try { setProgress({ ...EMPTY, ...JSON.parse(p) }); } catch {} }
    loaded.current = true;
    setReady(true);
  }, []);

  const update = useCallback((f: (p: Progress) => Progress) => {
    if (!loaded.current) return;
    setProgress((p) => {
      let n = f(p);
      const now = new Date(), today = dayKey(now);
      if (n.last !== today) {
        const y = new Date(now); y.setDate(y.getDate() - 1);
        n = { ...n, streak: n.last === dayKey(y) ? n.streak + 1 : 1, last: today };
      }
      put("hc-progress", JSON.stringify(n));
      return n;
    });
  }, []);

  const value: Prefs = {
    script, mlang, dark, progress, ready, update,
    setScript: (s) => { setScriptState(s); put("hc-script", s); },
    setMlang: (m) => { setMlangState(m); put("hc-mlang", m); },
    toggleTheme: () => {
      const next = dark ? "light" : "dark";
      document.documentElement.dataset.theme = next;
      put("hc-theme", next);
      setDark(!dark);
    },
  };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function usePrefs(): Prefs {
  const c = useContext(Ctx);
  if (!c) throw new Error("PrefsProvider is missing");
  return c;
}
