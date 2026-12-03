const text = ["जय श्री राम", "जय हनुमान", "जय बजरंगबली", "जय सिया राम", "जय पवनपुत्र", "जय संकटमोचन"];

export default function Marquee() {
  const row = (k: number) => (
    <div className="mq-row" key={k} aria-hidden={k === 1}>
      {text.map((t) => <span key={t}>{t}<i /></span>)}
    </div>
  );
  return <div className="marquee" role="presentation"><div className="mq-track">{[0, 1].map(row)}</div></div>;
}
