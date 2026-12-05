import useReveal from "../../hooks/useReveal.js";
import { useRef } from "react";
import "./Trust.css";

const ITEMS = [
  ["Free delivery", "Across India, 3–5 days", ["M3 7h11v9H3z", "M14 10h4l3 3v3h-7", "M7 19a1.5 1.5 0 1 0 0-.01", "M17 19a1.5 1.5 0 1 0 0-.01"]],
  ["Cash on delivery", "Pay when it arrives", ["M3 6h18v12H3z", "M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z"]],
  ["1-year warranty", "Brand-covered repairs", ["M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z", "M9 12l2 2 4-4"]],
  ["7-day returns", "No questions asked", ["M4 12a8 8 0 1 0 3-6.2", "M4 4v4h4"]]
];

/** Row of delivery / payment / warranty promises, shown right under the hero story. */
export default function Trust() {
  const ref = useRef(null);
  useReveal(ref);
  return (
    <section className="trust" ref={ref} aria-label="Our promises">
      {ITEMS.map(([title, text, paths], i) => (
        <div className="trust__item reveal" data-delay={i * 0.08} key={title}>
          <svg viewBox="0 0 24 24" aria-hidden="true">{paths.map((d, k) => <path key={k} d={d} />)}</svg>
          <div><b>{title}</b><span>{text}</span></div>
        </div>
      ))}
    </section>
  );
}
