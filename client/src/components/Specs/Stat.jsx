import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "../../utils/gsap.js";

/** Number that counts up when scrolled into view. */
export default function Stat({ label, value, unit, decimals = 0 }) {
  const num = useRef(null);
  useEffect(() => {
    const el = num.current, o = { v: 0 };
    const st = ScrollTrigger.create({ trigger: el, start: "top 88%", once: true,
      onEnter: () => gsap.to(o, { v: value, duration: 1.4, ease: "power2.out", onUpdate: () => (el.textContent = o.v.toFixed(decimals)) }) });
    return () => st.kill();
  }, [value, decimals]);
  return (
    <div className="stat reveal">
      <b><span ref={num}>0</span> <small>{unit}</small></b>
      <span>{label}</span>
    </div>
  );
}
