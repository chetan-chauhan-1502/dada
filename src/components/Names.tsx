"use client";
import { useState } from "react";
import { NAMES } from "@/lib/content";

export default function Names() {
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section className="wrap sec" id="names">
      <p className="kicker rv">Learn</p>
      <h2 className="h2 rv">Twelve names, twelve meanings</h2>
      <p className="sub rv">Hover or tap a card to turn it over.</p>
      <div className="names rv">
        {NAMES.map(([d, e, m], k) => (
          <button key={e} className={"flip" + (open === k ? " on" : "")} onClick={() => setOpen(open === k ? null : k)} data-cursor="Flip" aria-label={`${e}: ${m}`}>
            <span className="face front"><b>{d}</b><small>{e}</small></span>
            <span className="face back"><small>{m}</small></span>
          </button>
        ))}
      </div>
    </section>
  );
}
