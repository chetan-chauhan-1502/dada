import Link from "next/link";

const items = [["/#reader", "Read"], ["/#mala", "Mala"], ["/#diya", "Diya"], ["/guide", "Guide"], ["/songs", "Songs"]];

export default function Dock() {
  return <nav className="dock" aria-label="Quick actions">{items.map(([h, l]) => <Link key={l} href={h}>{l}</Link>)}</nav>;
}
