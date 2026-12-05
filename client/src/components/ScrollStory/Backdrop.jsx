import "./Backdrop.css";

// Equaliser bars: [delay, duration] per bar so they never move in sync.
const BARS = Array.from({ length: 56 }, (_, i) => [-(((i * 37) % 17) / 10).toFixed(2), (0.7 + ((i * 53) % 11) / 10).toFixed(2)]);

/** Background art for the stats page: grid, diagonal light slab, speed lines, equaliser. */
export default function Backdrop() {
  return (
    <div className="backdrop" aria-hidden="true">
      <div className="backdrop__grid" />
      <div className="backdrop__slab" />
      <i className="backdrop__line backdrop__line--1" />
      <i className="backdrop__line backdrop__line--2" />
      <i className="backdrop__line backdrop__line--3" />
      <div className="backdrop__eq">{BARS.map(([d, t], i) => <i key={i} style={{ animationDelay: d + "s", animationDuration: t + "s" }} />)}</div>
    </div>
  );
}
