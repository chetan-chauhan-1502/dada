"use client";
import { STORY } from "@/lib/content";

export default function Story() {
  return (
    <section className="wrap sec" id="story">
      <p className="kicker rv">Learn</p>
      <h2 className="h2 rv">The story behind the verses</h2>
      <p className="sub rv">Seven moments from Hanuman’s life as the Chalisa tells them. Open any card to jump to the verse.</p>
      <ol className="tl">
        {STORY.map((s, k) => (
          <li key={s.t} className="rv" style={{ ["--d" as string]: `${k * 0.05}s` } as React.CSSProperties}>
            <span className="dot">{k + 1}</span>
            <div className="glass tc">
              <h3>{s.t}</h3><p>{s.text}</p>
              <button className="btn ghost sm mag" data-cursor="Read" onClick={() => window.dispatchEvent(new CustomEvent("open-verse", { detail: s.v }))}>Read {s.tag}</button>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
