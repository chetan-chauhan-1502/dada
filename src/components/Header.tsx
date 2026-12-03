"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { usePrefs } from "@/lib/prefs";
import { SCRIPTS } from "@/lib/chalisa";
import Equalizer from "./Equalizer";

export default function Header() {
  const path = usePathname();
  const { script, setScript, dark, toggleTheme, progress } = usePrefs();
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const close = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false); };
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); setMenu(false); } };
    const openLang = () => { setOpen(true); window.scrollTo({ top: 0, behavior: "smooth" }); };
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", key);
    window.addEventListener("open-lang", openLang);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", key);
      window.removeEventListener("open-lang", openLang);
    };
  }, []);
  useEffect(() => setMenu(false), [path]);

  const cur = SCRIPTS.find((s) => s.id === script) ?? SCRIPTS[0];
  const links = [
    { href: "/", label: "Home", on: path === "/", eq: false },
    { href: "/#reader", label: "Read", on: false, eq: false },
    { href: "/#mala", label: "Practice", on: false, eq: false },
    { href: "/#story", label: "Learn", on: false, eq: false },
    { href: "/guide", label: "Guide", on: path === "/guide", eq: false },
    { href: "/songs", label: "Songs", on: path === "/songs", eq: true },
  ];

  return (
    <header className="hdr">
      <div className="wrap hdr-in">
        <Link className="brand" href="/">
          <svg className="flame" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2c1 4 5 6 5 11a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-4-1-6 1-10z" /></svg>
          <span>Hanuman Chalisa</span>
        </Link>

        <nav className={"links" + (menu ? " show" : "")} aria-label="Main">
          {links.map((l) => (
            <Link key={l.label} href={l.href} className={l.on ? "on" : ""} aria-current={l.on ? "page" : undefined}>
              {l.label}{l.eq && <Equalizer />}
            </Link>
          ))}
        </nav>

        <div className="tools-h">
          {progress.streak > 0 && (
            <span className="streak" title="Day streak">
              <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2c1 4 5 6 5 11a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-4-1-6 1-10z" /></svg>{progress.streak}
            </span>
          )}
          <div className="dd" ref={ref}>
            <button className="chipbtn" aria-haspopup="listbox" aria-expanded={open} onClick={() => setOpen(!open)} aria-label="Change language">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18" /></svg>
              <span className="lbl">{cur.n.split(" / ")[0]}</span>
              <svg className="chev" width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>
            </button>
            {open && (
              <ul className="dd-menu" role="listbox" aria-label="Language">
                {SCRIPTS.map((s) => (
                  <li key={s.id}>
                    <button role="option" aria-selected={s.id === script} onClick={() => { setScript(s.id); setOpen(false); }}>
                      <span lang={s.lang}>{s.n.split(" / ")[0]}</span>
                      {s.id === script && <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8.5l3.2 3L13 4.5" fill="none" stroke="currentColor" strokeWidth="2" /></svg>}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <button className="sw" role="switch" aria-checked={dark} aria-label="Dark mode" onClick={toggleTheme}>
            <svg className="s-sun" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2" /></svg>
            <svg className="s-moon" width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5z" /></svg>
          </button>

          <button className="burger" aria-label="Menu" aria-expanded={menu} onClick={() => setMenu(!menu)}>
            <i /><i /><i />
          </button>
        </div>
      </div>
    </header>
  );
}
