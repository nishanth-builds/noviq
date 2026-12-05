import { useEffect, useRef } from "react";
import { gsap } from "../../utils/gsap.js";
import { STATS, SPEC_ROWS } from "../../data/content.js";
import Section from "../Section/Section.jsx";
import Tilt from "../Tilt/Tilt.jsx";
import Stat from "./Stat.jsx";
import "./Specs.css";

export default function Specs({ products, selected, onSelect }) {
  const pic = useRef(null);
  useEffect(() => { if (pic.current) gsap.fromTo(pic.current, { opacity: 0.2, x: -30 }, { opacity: 1, x: 0, duration: 0.5, ease: "power3.out" }); }, [selected?.slug]);

  return (
    <Section id="specs" eyebrow="Specifications" title="The numbers behind the charge." style={{ "--a": selected?.accent }}>
      <div className="specs__wrap">
        <div className="specs__pic reveal">
          {selected && <Tilt max={10} scale={1.03} lift={-6}><img ref={pic} src={selected.image} alt={selected.name} width="1000" height="747" /></Tilt>}
          <div className="specs__dots">
            {products.map(p => <button key={p.slug} className={"specs__dot" + (p.slug === selected?.slug ? " is-on" : "")} style={{ "--c": p.accent }} aria-label={p.name} onClick={() => onSelect(p.slug)} />)}
          </div>
        </div>
        <div>
          <div className="specs__stats">{STATS.map(([label, value, unit, decimals]) => <Stat key={label} label={label} value={value} unit={unit} decimals={decimals} />)}</div>
          <table className="specs__table"><tbody>{SPEC_ROWS.map(([a, b]) => <tr key={a}><td>{a}</td><td>{b}</td></tr>)}</tbody></table>
        </div>
      </div>
    </Section>
  );
}
