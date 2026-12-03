import Link from "next/link";

const topics = ["Birth and names", "Childhood stories", "Ramayana in order", "Mahabharata", "Ashta Siddhis", "Mantras", "Temples", "Hanuman and Shani", "Myths vs scripture"];

export default function GuideTeaser() {
  return (
    <section className="wrap sec">
      <div className="glass gt rv">
        <p className="kicker">New</p>
        <h2 className="h2">The complete Hanuman guide</h2>
        <p className="sub">Twenty chapters, from his birth to his temples around the world. Every story names its source, and notes where traditions differ.</p>
        <div className="topics">{topics.map((t) => <span key={t}>{t}</span>)}</div>
        <Link className="btn primary mag" data-cursor="Open" href="/guide">Open the guide</Link>
      </div>
    </section>
  );
}
