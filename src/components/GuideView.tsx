"use client";
import { Fragment, useEffect, useMemo, useState } from "react";
import { GUIDE, type Block } from "@/lib/guide";

const rich = (s: string) =>
  s.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g).map((t, i) =>
    t.startsWith("**") ? <strong key={i}>{t.slice(2, -2)}</strong> : t.startsWith("*") && t.length > 2 ? <em key={i}>{t.slice(1, -1)}</em> : <Fragment key={i}>{t}</Fragment>);

function Blk({ b }: { b: Block }) {
  switch (b[0]) {
    case "p": return <p>{rich(b[1])}</p>;
    case "h": return <h3>{b[1]}</h3>;
    case "ul": return <ul>{b[1].map((x, i) => <li key={i}>{rich(x)}</li>)}</ul>;
    case "note": return <aside className="gnote">{rich(b[1])}</aside>;
    case "src": return <p className="gsrc">{rich(b[1])}</p>;
    case "table": return (
      <div className="gtable"><table>
        <thead><tr>{b[1].map((h) => <th key={h}>{h}</th>)}</tr></thead>
        <tbody>{b[2].map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j} data-l={b[1][j]}>{rich(c)}</td>)}</tr>)}</tbody>
      </table></div>
    );
  }
}

const text = (blocks: Block[]) => JSON.stringify(blocks).toLowerCase();
const go = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });

export default function GuideView() {
  const [q, setQ] = useState("");
  const [active, setActive] = useState(GUIDE[0].id);
  const list = useMemo(() => {
    const n = q.trim().toLowerCase();
    return n ? GUIDE.filter((s) => s.title.toLowerCase().includes(n) || text(s.blocks).includes(n)) : GUIDE;
  }, [q]);

  useEffect(() => {
    const els = list.map((s) => document.getElementById(s.id)).filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); }), { rootMargin: "-25% 0px -65% 0px" });
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [list]);

  return (
    <main className="wrap guide">
      <aside className="toc">
        <label className="gsearch">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="M20 20l-4-4" /></svg>
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search the guide" aria-label="Search the guide" />
        </label>
        <nav aria-label="Guide contents">
          {list.map((s) => (
            <button key={s.id} className={s.id === active ? "on" : ""} onClick={() => go(s.id)}>
              <i>{GUIDE.indexOf(s) + 1}</i><span>{s.title}</span>
            </button>
          ))}
        </nav>
      </aside>

      <div className="gbody">
        <p className="gintro">A complete, source-aware guide to Hanuman Ji. Each story names its source (Valmiki Ramayana, Ramcharitmanas, Mahabharata, the Puranas or folk tradition), and notes where versions differ. Benefits mentioned are devotional beliefs, not promises.</p>
        {list.length === 0 && <p className="gnone">Nothing found for “{q}”. Try another word, such as Sanjeevani, Shani or mantra.</p>}
        {list.map((s) => (
          <section key={s.id} id={s.id} className="gsec">
            <header>
              <span className="gnum">{String(GUIDE.indexOf(s) + 1).padStart(2, "0")}</span>
              <h2>{s.title}</h2>
              {s.deva && <small>{s.deva}</small>}
            </header>
            {s.blocks.map((b, i) => <Blk key={i} b={b} />)}
          </section>
        ))}
      </div>
    </main>
  );
}
