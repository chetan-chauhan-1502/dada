import Link from "next/link";
import Equalizer from "./Equalizer";

export default function SongsTeaser() {
  return (
    <section className="wrap sec">
      <div className="glass tz rv">
        <div>
          <Equalizer />
          <h2 className="h2">Keep the music playing</h2>
          <p>Open the Songs page to play the Hanuman Chalisa, aarti and bhajans. Paste any YouTube link to build your own queue.</p>
          <Link className="btn primary mag" data-cursor="Play" href="/songs">Open songs</Link>
        </div>
        <div className="vinyl" aria-hidden="true"><i /></div>
      </div>
    </section>
  );
}
