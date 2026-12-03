"use client";
import { useEffect, useState } from "react";
import { SCRIPTS, verses, verseLines, meaningOf, hasHindi } from "@/lib/chalisa";
import { usePrefs } from "@/lib/prefs";

const label = (k: number, n: number) => (k < 2 ? `D${k + 1}` : k === n - 1 ? "End" : String(k - 1));

export default function Reader() {
  const { script, mlang, setMlang, progress, update, ready } = usePrefs();
  const n = verses.length;
  const [idx, setIdx] = useState(0);
  const [showMeaning, setShowMeaning] = useState(true);
  const [playing, setPlaying] = useState(false);
  const [lit, setLit] = useState(99);
  const [big, setBig] = useState(false);
  const [fs, setFs] = useState(1);
  const [copied, setCopied] = useState(false);

  useEffect(() => { if (ready) setIdx(Math.min(progress.lastVerse, n - 1)); }, [ready]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    const h = (e: Event) => { setPlaying(false); setIdx((e as CustomEvent<number>).detail); document.getElementById("reader")?.scrollIntoView({ behavior: "smooth" }); };
    window.addEventListener("open-verse", h);
    return () => window.removeEventListener("open-verse", h);
  }, []);
  useEffect(() => {
    update((p) => (p.read.includes(idx) && p.lastVerse === idx ? p : { ...p, read: p.read.includes(idx) ? p.read : [...p.read, idx], lastVerse: idx }));
  }, [idx, update]);

  // Recite along
  useEffect(() => {
    if (!playing) { setLit(99); return; }
    setLit(0);
    const a = setTimeout(() => setLit(1), 300), b = setTimeout(() => setLit(2), 3100);
    const next = setTimeout(() => (idx < n - 1 ? setIdx(idx + 1) : setPlaying(false)), 6800);
    return () => { clearTimeout(a); clearTimeout(b); clearTimeout(next); };
  }, [playing, idx, n]);

  // Immersive mode: keyboard and scroll lock
  useEffect(() => {
    if (!big) return;
    const key = (e: KeyboardEvent) => {
      if (e.key === "Escape") setBig(false);
      if (e.key === "ArrowRight") setIdx((i) => Math.min(n - 1, i + 1));
      if (e.key === "ArrowLeft") setIdx((i) => Math.max(0, i - 1));
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", key);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", key); };
  }, [big, n]);

  const sc = SCRIPTS.find((s) => s.id === script) ?? SCRIPTS[0];
  const lines = verseLines(idx, script);
  const meaning = meaningOf(idx, mlang);
  const marked = progress.marks.includes(idx);
  const pick = (k: number) => { setPlaying(false); setIdx(k); };
  const mark = () => update((p) => ({ ...p, marks: p.marks.includes(idx) ? p.marks.filter((x) => x !== idx) : [...p.marks, idx] }));
  const copy = () => { void navigator.clipboard?.writeText(lines.join("\n") + "\n" + meaning); setCopied(true); setTimeout(() => setCopied(false), 1600); };

  return (
    <main className="wrap sec" id="reader">
      <p className="kicker rv">Read and recite</p>
      <h2 className="h2 rv">All 40 verses, in your script</h2>
      <p className="sub rv">Reading in <b lang={sc.lang}>{sc.n.split(" / ")[0]}</b>. Change language from the globe menu. Your place is saved automatically.</p>

      <div className="chips rv" role="tablist" aria-label="Verses">
        {verses.map((_, k) => (
          <button key={k} role="tab" aria-selected={k === idx} className={"vc" + (progress.read.includes(k) ? " read" : "") + (progress.marks.includes(k) ? " mark" : "")} onClick={() => pick(k)}>{label(k, n)}</button>
        ))}
      </div>

      <div className="rd rv">
        <article className="glass card" data-tilt aria-live="polite" style={{ ["--fs" as string]: fs } as React.CSSProperties}>
          <div className="card-top">
            <span className="tag">{verses[idx].t}</span>
            <div className="mini">
              <button className="ib" onClick={() => setFs(Math.max(0.8, fs - 0.1))} aria-label="Smaller text">A−</button>
              <button className="ib" onClick={() => setFs(Math.min(1.5, fs + 0.1))} aria-label="Larger text">A+</button>
              <button className={"ib star" + (marked ? " on" : "")} onClick={mark} aria-pressed={marked} aria-label="Save verse"><svg width="18" height="18" viewBox="0 0 24 24"><path d="M12 3l2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.2 6.4 20.2l1.1-6.2L3 9.6l6.2-.9z" /></svg></button>
              <button className="ib" onClick={copy}>{copied ? "Copied" : "Copy"}</button>
            </div>
          </div>
          <div key={idx} className="vbody">
            <div id="lines" lang={sc.lang}>
              {lines.map((x, k) => <p key={k} className={"line" + (k < lit ? " on" : "")}>{x}</p>)}
            </div>
            <p className="meaning" lang="en" hidden={!showMeaning}>{meaning}</p>
            {showMeaning && mlang === "hi" && !hasHindi(idx) && <p className="note">Hindi meaning is not written for this verse yet, so English is shown.</p>}
          </div>
        </article>

        <aside className="glass ctl">
          <div className="tools">
            <button className="btn primary sm tog mag" data-cursor={playing ? "Pause" : "Play"} aria-pressed={playing} onClick={() => { if (!playing && idx === n - 1) setIdx(0); setPlaying(!playing); }}>{playing ? "Pause" : "Recite along"}</button>
            <button className="btn ghost sm mag" data-cursor="Focus" onClick={() => setBig(true)}>Focus mode</button>
          </div>
          <label className="field">Meaning language
            <select value={mlang} onChange={(e) => setMlang(e.target.value as "en" | "hi")}><option value="en">English</option><option value="hi">हिन्दी (verses 1 to 6)</option></select>
          </label>
          <button className="btn ghost sm tog" aria-pressed={showMeaning} onClick={() => setShowMeaning(!showMeaning)}>{showMeaning ? "Hide meaning" : "Show meaning"}</button>
          <div className="bar" aria-hidden="true"><i style={{ width: `${((idx + 1) / n) * 100}%` }} /></div>
          <div className="nav2">
            <button className="btn ghost sm" disabled={idx === 0} onClick={() => pick(idx - 1)}>Previous</button>
            <span className="count">{idx + 1} / {n}</span>
            <button className="btn primary sm" disabled={idx === n - 1} onClick={() => pick(idx + 1)}>Next</button>
          </div>
          <p className="legend"><i className="d read" /> read <i className="d mark" /> saved</p>
        </aside>
      </div>

      {big && (
        <div className="immerse" role="dialog" aria-modal="true" aria-label="Focus mode">
          <div className="im-glow" aria-hidden="true" />
          <button className="x" onClick={() => setBig(false)} aria-label="Close focus mode">×</button>
          <div key={idx} className="im-in">
            <span className="tag">{verses[idx].t}</span>
            <div lang={sc.lang} className="im-lines">{lines.map((x, k) => <p key={k} className="line on">{x}</p>)}</div>
            <p className="meaning">{meaning}</p>
          </div>
          <div className="im-nav">
            <button className="round" aria-label="Previous verse" disabled={idx === 0} onClick={() => setIdx(idx - 1)}>‹</button>
            <span>{idx + 1} / {n}</span>
            <button className="round" aria-label="Next verse" disabled={idx === n - 1} onClick={() => setIdx(idx + 1)}>›</button>
          </div>
        </div>
      )}
    </main>
  );
}
