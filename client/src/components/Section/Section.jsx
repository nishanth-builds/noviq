import { useRef } from "react";
import useReveal from "../../hooks/useReveal.js";
import "./Section.css";

/** Page section with optional eyebrow + heading. Anything inside with class "reveal" animates in on scroll. */
export default function Section({ id, eyebrow, title, style, children }) {
  const ref = useRef(null);
  useReveal(ref);
  return (
    <section className="section" id={id} ref={ref} style={style}>
      {eyebrow && <p className="section__eyebrow reveal">{eyebrow}</p>}
      {title && <h2 className="section__title reveal">{title}</h2>}
      {children}
    </section>
  );
}
