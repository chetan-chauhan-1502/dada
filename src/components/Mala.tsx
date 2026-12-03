"use client";
import { useState } from "react";
import { usePrefs } from "@/lib/prefs";
import { bell, tick } from "@/lib/sound";

const N = 108;
const beads = Array.from({ length: N }, (_, k) => {
  const a = (k / N) * Math.PI * 2 - Math.PI / 2;
  return { x: +(200 + 168 * Math.cos(a)).toFixed(2), y: +(200 + 168 * Math.sin(a)).toFixed(2) };
});

export default function Mala() {
  const { progress, update } = usePrefs();
  const [sound, setSound] = useState(true);
  const [pulse, setPulse] = useState(0);
  const cur = progress.beads % N, rounds = Math.floor(progress.beads / N);

  const tap = () => {
    update((p) => ({ ...p, beads: p.beads + 1 }));
    setPulse((x) => x + 1);
    navigator.vibrate?.(12);
    if (sound) { if ((progress.beads + 1) % N === 0) bell(); else tick(); }
  };

  return (
    <section className="wrap sec" id="mala">
      <p className="kicker rv">Practice</p>
      <h2 className="h2 rv">Your digital mala</h2>
      <p className="sub rv">Tap the centre for every repetition of your mantra, such as “Jai Shri Ram”. One round is 108 beads. Your count is saved on this device.</p>
      <div className="mala rv">
        <div className="glass mring">
          <svg viewBox="0 0 400 400" className="beads" style={{ rotate: `${-(cur * 360) / N}deg` }} aria-hidden="true">
            {beads.map((b, k) => <circle key={k} cx={b.x} cy={b.y} r={k === 0 ? 7 : 5} className={"bead" + (k < cur ? " on" : "") + (k === 0 ? " guru" : "")} />)}
          </svg>
          <button key={pulse} className="tap mag" data-cursor="Tap" onClick={tap} aria-label={`Count a bead. ${cur} of ${N}`}>
            <span className="deva">जय श्री राम</span>
            <b>{cur}</b><small>of {N}</small>
          </button>
        </div>
        <div className="mstats">
          <div className="glass ms"><b>{rounds}</b><span>rounds done</span></div>
          <div className="glass ms"><b>{progress.beads}</b><span>total beads</span></div>
          <div className="glass ms"><b>{N - cur}</b><span>to finish this round</span></div>
          <div className="row">
            <button className="btn ghost sm tog" aria-pressed={sound} onClick={() => setSound(!sound)}>{sound ? "Sound on" : "Sound off"}</button>
            <button className="btn ghost sm" onClick={() => update((p) => ({ ...p, beads: p.beads - (p.beads % N) }))}>Restart round</button>
          </div>
        </div>
      </div>
    </section>
  );
}
