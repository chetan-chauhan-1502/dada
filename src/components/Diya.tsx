"use client";
import { useState } from "react";
import { usePrefs } from "@/lib/prefs";
import { bell, tone } from "@/lib/sound";

export default function Diya() {
  const { progress, update } = usePrefs();
  const [lit, setLit] = useState<boolean[]>([false, false, false, false, false]);
  const all = lit.every(Boolean);

  const light = (k: number) => {
    if (lit[k]) return;
    const next = lit.map((x, i) => (i === k ? true : x));
    setLit((cur) => cur.map((x, i) => (i === k ? true : x)));
    update((p) => ({ ...p, diyas: p.diyas + 1 }));
    if (next.every(Boolean)) bell(); else tone(520 + k * 90, 1.8, 0.1);
  };

  return (
    <section className="wrap sec" id="diya">
      <p className="kicker rv">Offering</p>
      <h2 className="h2 rv">Light five diyas</h2>
      <p className="sub rv">Tap each diya to light it. You have lit {progress.diyas} so far.</p>
      <div className={"diyas glass rv" + (all ? " all" : "")}>
        <div className="drow">
          {lit.map((on, k) => (
            <button key={k} className={"diya" + (on ? " lit" : "")} onClick={() => light(k)} aria-pressed={on} aria-label={`Diya ${k + 1}`} data-cursor="Light">
              <svg viewBox="0 0 100 100" aria-hidden="true">
                <path className="fl" d="M50 8c4 14 18 20 18 38a18 18 0 0 1-36 0c0-7 3-11 7-15 0 7 4 11 8 11-1-15-5-21 3-34z" />
                <path className="bowl" d="M12 62h76c0 18-14 30-38 30S12 80 12 62z" />
                <ellipse className="oil" cx="50" cy="62" rx="38" ry="5" />
              </svg>
            </button>
          ))}
        </div>
        <p className="amen" aria-live="polite">{all ? "जय श्री राम" : "Tap a diya"}</p>
        {all && <button className="btn ghost sm" onClick={() => setLit([false, false, false, false, false])}>Light again</button>}
      </div>
    </section>
  );
}
