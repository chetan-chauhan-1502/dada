import Link from "next/link";

export default function Footer() {
  return (
    <footer className="foot">
      <div className="wrap foot-in">
        <b>जय श्री राम</b>
        <nav><Link href="/">Home</Link><Link href="/#reader">Read</Link><Link href="/#mala">Practice</Link><Link href="/#story">Learn</Link><Link href="/guide">Guide</Link><Link href="/songs">Songs</Link></nav>
        <small>Chalisa text by Tulsidas. Songs play from their original YouTube channels.</small>
      </div>
    </footer>
  );
}
