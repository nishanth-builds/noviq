import { gsap, ScrollTrigger } from "./gsap.js";

let tween = null;
const USER_INPUT = ["wheel", "touchstart", "keydown", "mousedown"];

// Smooth, eased scroll. Duration grows with distance so the pinned story never rushes past.
// It stops only when the user takes over (wheel / touch / key / click).
export function smoothScrollTo(target) {
  tween?.kill();
  const max = document.documentElement.scrollHeight - window.innerHeight;
  const y = gsap.utils.clamp(0, max, target);
  const o = { y: window.scrollY };
  const dist = Math.abs(y - o.y);
  if (dist < 2) return;

  const stop = () => { tween?.kill(); cleanup(); };
  const cleanup = () => USER_INPUT.forEach(ev => window.removeEventListener(ev, stop));
  USER_INPUT.forEach(ev => window.addEventListener(ev, stop, { passive: true }));

  tween = gsap.to(o, {
    y, duration: gsap.utils.clamp(1.2, 4, dist / 1100), ease: "power2.inOut",
    onUpdate: () => window.scrollTo({ top: o.y, behavior: "instant" }),
    onComplete: cleanup
  });
}

// Jump to a nav target: a normal section, or a point inside the pinned scroll story.
export function scrollToSection(where) {
  const el = document.getElementById(where);
  if (el) return smoothScrollTo(el.getBoundingClientRect().top + window.scrollY - 110);

  const st = ScrollTrigger.getById("story");
  if (!st) return smoothScrollTo(where === "home" ? 0 : document.body.scrollHeight);
  const total = st.animation.duration() || 1;
  const frac = where === "home" ? 0 : where === "about" ? 2.2 / total : 1;
  smoothScrollTo(st.start + (st.end - st.start) * frac);
}
