import { useEffect } from "react";
import { gsap } from "../utils/gsap.js";

// Fades/slides up every `.reveal` inside `ref` as it scrolls into view. Optional data-delay="0.1".
export default function useReveal(ref) {
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray(".reveal").forEach(el =>
        gsap.from(el, { y: 50, opacity: 0, duration: 0.8, delay: +el.dataset.delay || 0, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 88%" } }));
    }, ref);
    return () => ctx.revert();
  }, []);
}
