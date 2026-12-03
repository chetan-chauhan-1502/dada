export default function Equalizer({ on = true }: { on?: boolean }) {
  return <span className={"eq" + (on ? " on" : "")} aria-hidden="true"><i /><i /><i /><i /></span>;
}
