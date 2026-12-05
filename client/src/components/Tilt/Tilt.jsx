import { useEffect, useRef } from "react";
import { gsap } from "../../utils/gsap.js";
import "./Tilt.css";

/**
 * Wrap anything to give it a 3D hover: it rotates toward the cursor, lifts and scales up.
 * <Tilt max={14} scale={1.05} lift={-12}><img .../></Tilt>
 * The OUTER element never moves (so its size/position stays measurable); only the inner one transforms.
 */
export default function Tilt({ children, className = "", max = 12, scale = 1.04, lift = -10 }) {
  const outer = useRef(null), inner = useRef(null), fx = useRef(null);

  useEffect(() => {
    const el = inner.current;
    const mm = gsap.matchMedia();
    mm.add("(hover: hover) and (prefers-reduced-motion: no-preference)", () => {
      gsap.set(el, { transformPerspective: 900 });
      fx.current = {
        rx: gsap.quickTo(el, "rotationX", { duration: 0.5, ease: "power3.out" }),
        ry: gsap.quickTo(el, "rotationY", { duration: 0.5, ease: "power3.out" })
      };
      return () => { fx.current = null; gsap.set(el, { clearProps: "transform" }); };
    });
    return () => mm.revert();
  }, []);

  const move = e => {
    if (!fx.current) return;
    const r = outer.current.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5;
    fx.current.ry(px * 2 * max); fx.current.rx(-py * 2 * max);
  };
  const enter = () => fx.current && gsap.to(inner.current, { y: lift, scale, duration: 0.5, ease: "power3.out", overwrite: "auto" });
  const leave = () => {
    if (!fx.current) return;
    fx.current.rx(0); fx.current.ry(0);
    gsap.to(inner.current, { y: 0, scale: 1, duration: 0.7, ease: "power3.out", overwrite: "auto" });
  };

  return (
    <div ref={outer} className={"tilt " + className} onPointerEnter={enter} onPointerMove={move} onPointerLeave={leave}>
      <div ref={inner} className="tilt__inner">{children}</div>
    </div>
  );
}
