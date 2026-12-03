export default function PageHero({ kicker, title, deva, text }: { kicker: string; title: string; deva: string; text: string }) {
  return (
    <section className="phero">
      <div className="mesh" aria-hidden="true"><i /><i /><i /></div>
      <div className="wrap">
        <span className="pill"><i />{kicker}</span>
        <h1><span className="w1">{title}</span></h1>
        <p className="deva">{deva}</p>
        <p className="lead">{text}</p>
      </div>
    </section>
  );
}
