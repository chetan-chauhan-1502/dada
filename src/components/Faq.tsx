import { FAQ } from "@/lib/content";

export default function Faq() {
  return (
    <section className="wrap sec" id="faq">
      <p className="kicker rv">Good to know</p>
      <h2 className="h2 rv">Questions people ask</h2>
      <div className="faq rv">
        {FAQ.map((f) => (
          <details key={f.q} className="glass">
            <summary data-cursor="Open">{f.q}<i /></summary>
            <p>{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
