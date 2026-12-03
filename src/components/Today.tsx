"use client";
import { useEffect, useState } from "react";
import { verses, verseLines, meaningOf } from "@/lib/chalisa";
import { usePrefs } from "@/lib/prefs";

const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

export default function Today() {
  const { script, mlang, progress } = usePrefs();
  const [now, setNow] = useState<Date | null>(null);
  const [copied, setCopied] = useState(false);
  useEffect(() => setNow(new Date()), []);

  const n = verses.length;
  const doy = now ? Math.floor((now.getTime() - new Date(now.getFullYear(), 0, 0).getTime()) / 864e5) : 0;
  const vi = 2 + (doy % 40);
  const lines = verseLines(vi, script);
  const hour = now?.getHours() ?? 9;
  const greet = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";
  const until = (d: number) => (d - (now?.getDay() ?? 0) + 7) % 7;
  const next = Math.min(until(2), until(6)), nextDay = until(2) <= until(6) ? 2 : 6;
  const seen = new Set(progress.read).size, pct = Math.round((seen / n) * 100), C = 2 * Math.PI * 44;

  const copy = () => {
    void navigator.clipboard?.writeText(lines.join("\n") + "\n" + meaningOf(vi, mlang));
    setCopied(true); setTimeout(() => setCopied(false), 1600);
  };

  return (
    <section className="wrap sec" id="today">
      <p className="kicker rv">{greet}</p>
      <h2 className="h2 rv">Today on your path</h2>
      <div className="bento rv">
        <article className="glass bc b-verse">
          <span className="tag">Verse of the day · Chaupai {vi - 1}</span>
          <div className="bv" id="vod">{lines.map((l, k) => <p key={k}>{l}</p>)}</div>
          <p className="bm">{meaningOf(vi, mlang)}</p>
          <div className="row">
            <button className="btn primary sm mag" data-cursor="Open" onClick={() => window.dispatchEvent(new CustomEvent("open-verse", { detail: vi }))}>Read this verse</button>
            <button className="btn ghost sm" onClick={copy}>{copied ? "Copied" : "Copy"}</button>
          </div>
        </article>
        <article className="glass bc">
          <span className="tag">Day streak</span>
          <div className="big"><b>{progress.streak}</b><svg width="34" height="34" viewBox="0 0 24 24" className="fl"><path d="M12 2c1 4 5 6 5 11a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-4-1-6 1-10z" /></svg></div>
          <p className="bm">{progress.streak > 0 ? "Read, count or light a diya tomorrow to keep it going." : "Read a verse, count a bead or light a diya to start your streak."}</p>
        </article>
        <article className="glass bc">
          <span className="tag">Hanuman day</span>
          <div className="big sm"><b>{next === 0 ? "Today" : `${next}d`}</b></div>
          <p className="bm">{next === 0 ? `${days[nextDay]} is a day many devotees keep for Hanuman.` : `${days[nextDay]} is the next day many devotees keep for Hanuman.`}</p>
        </article>
        <article className="glass bc">
          <span className="tag">Your progress</span>
          <div className="ringp">
            <svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="44" className="tr" /><circle cx="50" cy="50" r="44" className="pr" strokeDasharray={C} strokeDashoffset={C * (1 - pct / 100)} /></svg>
            <b>{pct}%</b>
          </div>
          <p className="bm">{seen} of {n} verses read</p>
        </article>
        <article className="glass bc">
          <span className="tag">Mala and diyas</span>
          <div className="big sm"><b>{progress.beads}</b></div>
          <p className="bm">beads counted · {progress.diyas} diyas lit · {progress.marks.length} saved</p>
        </article>
      </div>
    </section>
  );
}
