"use client";
import { useEffect, useState } from "react";

function Count({ to }: { to: number }) {
  const [v, setV] = useState(0);
  useEffect(() => {
    let f = 0; const t0 = performance.now();
    const tick = (t: number) => { const k = Math.min(1, (t - t0) / 1500); setV(Math.round(to * (1 - Math.pow(1 - k, 3)))); if (k < 1) f = requestAnimationFrame(tick); };
    f = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(f);
  }, [to]);
  return <>{v}</>;
}

const ringA = "जय हनुमान ज्ञान गुन सागर • जय कपीस तिहुँ लोक उजागर • राम दूत अतुलित बल धामा • ";
const ringB = "संकट कटै मिटै सब पीरा • जो सुमिरै हनुमत बलबीरा • जय श्री राम • ";

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="mesh" aria-hidden="true"><i /><i /><i /></div>
      <div className="wrap hero-grid">
        <div>
          <span className="pill"><i />Your daily Hanuman sadhana</span>
          <h1><span className="w1">Hanuman</span><em className="w2">Chalisa</em></h1>
          <p className="deva">श्री हनुमान चालीसा</p>
          <p className="lead">Read all 40 verses in your own script, follow the meaning, count your mala, light a diya and listen to bhajans. Come back every day and keep your streak alive.</p>
          <div className="cta">
            <a className="btn primary mag" data-cursor="Begin" href="#mala">Begin sadhana</a>
            <a className="btn ghost mag" data-cursor="Read" href="#reader">Read the verses</a>
          </div>
          <dl className="stats">
            <div><dt><Count to={43} /></dt><dd>Verses and dohas</dd></div>
            <div><dt><Count to={10} /></dt><dd>Scripts</dd></div>
            <div><dt><Count to={108} /></dt><dd>Bead mala</dd></div>
          </dl>
        </div>
        <div className="orbit" aria-hidden="true">
          <svg viewBox="0 0 520 520" className="rings">
            <defs>
              <path id="cA" d="M260,260 m-222,0 a222,222 0 1,1 444,0 a222,222 0 1,1 -444,0" />
              <path id="cB" d="M260,260 m-170,0 a170,170 0 1,1 340,0 a170,170 0 1,1 -340,0" />
            </defs>
            <g className="ra"><text><textPath href="#cA">{ringA.repeat(2)}</textPath></text></g>
            <g className="rb"><text><textPath href="#cB">{ringB.repeat(2)}</textPath></text></g>
            <circle cx="260" cy="260" r="248" className="hair" /><circle cx="260" cy="260" r="130" className="hair" />
          </svg>
          <div className="core">
            <svg viewBox="0 0 24 24"><path d="M12 2c1 4 5 6 5 11a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-4-1-6 1-10z" /></svg>
          </div>
          <span className="chip c1">जय श्री राम</span><span className="chip c2">108</span><span className="chip c3">ॐ</span>
        </div>
      </div>
      <a className="scroll" href="#today" aria-label="Scroll down"><i /></a>
    </section>
  );
}
