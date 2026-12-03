"use client";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

/** Cursor ring, ember trail, spotlight, parallax, tilt, magnetic buttons, ripples, click sparks and scroll reveal. */
export default function Effects() {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const path = usePathname();

  // Scroll reveal: runs again on every page change.
  useEffect(() => {
    const rv = [...document.querySelectorAll<HTMLElement>(".rv")];
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { rv.forEach((n) => n.classList.add("in")); return; }
    const io = new IntersectionObserver((es) => es.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
    }), { threshold: 0.12 });
    rv.forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, [path]);

  useEffect(() => {
    const rm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = matchMedia("(hover:hover) and (pointer:fine)").matches;
    const root = document.documentElement;
    const ring = ringRef.current!, dot = dotRef.current!, label = ring.firstElementChild as HTMLElement;
    const off: (() => void)[] = [];
    const on = <K extends keyof WindowEventMap>(t: K, f: (e: WindowEventMap[K]) => void) => {
      window.addEventListener(t, f);
      off.push(() => window.removeEventListener(t, f));
    };
    const spawn = (cls: string, x: number, y: number, vars: Record<string, string>, ms: number, bg?: string) => {
      const s = document.createElement("i");
      s.className = cls; s.style.left = x + "px"; s.style.top = y + "px";
      if (bg) s.style.background = bg;
      for (const k in vars) s.style.setProperty(k, vars[k]);
      document.body.appendChild(s);
      setTimeout(() => s.remove(), ms);
    };

    const prog = () => { const h = document.documentElement; root.style.setProperty("--prog", String(h.scrollTop / Math.max(1, h.scrollHeight - innerHeight))); };
    on("scroll", prog); prog();

    if (!rm) {
      // Click burst
      on("click", (e) => {
        for (let k = 0; k < 10; k++) {
          const a = (k / 10) * 6.283 + Math.random() * 0.5, d = 30 + Math.random() * 40;
          spawn("spark", e.clientX, e.clientY, { "--tx": Math.cos(a) * d + "px", "--ty": Math.sin(a) * d + "px" }, 700, k % 2 ? "var(--gold)" : "var(--acc2)");
        }
      });
      // Button ripple
      on("pointerdown", (e) => {
        const b = (e.target as Element).closest<HTMLElement>(".btn");
        if (!b) return;
        const r = b.getBoundingClientRect(), d = Math.max(r.width, r.height) * 2, s = document.createElement("span");
        s.className = "rip";
        s.style.cssText = `width:${d}px;height:${d}px;left:${e.clientX - r.left - d / 2}px;top:${e.clientY - r.top - d / 2}px`;
        b.appendChild(s);
        setTimeout(() => s.remove(), 600);
      });
      // Scroll parallax
      let ticking = false;
      on("scroll", () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => { root.style.setProperty("--sy", String(scrollY)); ticking = false; });
      });
    }

    let x = innerWidth / 2, y = innerHeight / 2, rx = x, ry = y, raf = 0, lx = 0, ly = 0;
    let tiltEl: HTMLElement | null = null, magEl: HTMLElement | null = null;

    on("pointermove", (e) => {
      const t = e.target as Element;
      const g = t.closest<HTMLElement>(".glass");
      if (g) {
        const r = g.getBoundingClientRect();
        g.style.setProperty("--cx", e.clientX - r.left + "px");
        g.style.setProperty("--cy", e.clientY - r.top + "px");
      }
      if (!fine || rm) return;
      x = e.clientX; y = e.clientY;
      document.body.classList.add("cursor-on");
      root.style.setProperty("--mx", x + "px"); root.style.setProperty("--my", y + "px");
      root.style.setProperty("--px", String((x / innerWidth - 0.5) * 2)); root.style.setProperty("--py", String((y / innerHeight - 0.5) * 2));
      dot.style.transform = `translate(${x}px,${y}px)`;
      const lab = t.closest<HTMLElement>("[data-cursor]");
      ring.classList.toggle("lab", !!lab);
      if (lab) label.textContent = lab.dataset.cursor ?? "";
      ring.classList.toggle("hov", !lab && !!t.closest("a,button,select,input,summary,.glass"));

      // Ember trail
      if (Math.hypot(x - lx, y - ly) > 18) {
        lx = x; ly = y;
        spawn("trail", x, y, { "--tx": Math.random() * 20 - 10 + "px" }, 800);
      }

      // 3D tilt on cards marked data-tilt
      const tl = g && g.hasAttribute("data-tilt") ? g : null;
      if (tiltEl && tiltEl !== tl) { tiltEl.style.transition = ""; tiltEl.style.transform = ""; }
      tiltEl = tl;
      if (tl) {
        const r = tl.getBoundingClientRect(), px = (x - r.left) / r.width - 0.5, py = (y - r.top) / r.height - 0.5;
        tl.style.transition = "transform .12s";
        tl.style.transform = `perspective(900px) rotateY(${px * 7}deg) rotateX(${-py * 7}deg)`;
      }

      // Magnetic buttons
      const m = t.closest<HTMLElement>(".mag");
      if (magEl && magEl !== m) magEl.style.transform = "";
      magEl = m;
      if (m) {
        const r = m.getBoundingClientRect();
        m.style.transform = `translate(${(x - r.left - r.width / 2) * 0.22}px,${(y - r.top - r.height / 2) * 0.35}px)`;
      }
    });

    if (fine && !rm) {
      const loop = () => {
        rx += (x - rx) * 0.16; ry += (y - ry) * 0.16;
        ring.style.transform = `translate(${rx}px,${ry}px)`;
        raf = requestAnimationFrame(loop);
      };
      loop();
      on("pointerdown", () => ring.classList.add("down"));
      on("pointerup", () => ring.classList.remove("down"));
    }
    return () => { off.forEach((f) => f()); cancelAnimationFrame(raf); };
  }, []);

  return (<><div ref={ringRef} className="cur ring"><span /></div><div ref={dotRef} className="cur dot" /></>);
}
