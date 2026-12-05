import { gsap } from "./gsap.js";

// A copy of the headphone image flies into the cart button.
export function flyToCart(mediaEl, cartBtn) {
  const img = mediaEl?.querySelector("img");
  if (!img || !cartBtn) return;
  const a = mediaEl.getBoundingClientRect(), b = cartBtn.getBoundingClientRect();
  const c = img.cloneNode();
  Object.assign(c.style, { position: "fixed", left: a.left + "px", top: a.top + "px", width: a.width + "px", height: a.height + "px", zIndex: 60, pointerEvents: "none", opacity: 1, transform: "none" });
  document.body.appendChild(c);
  gsap.to(c, {
    x: b.left + b.width / 2 - (a.left + a.width / 2), y: b.top + b.height / 2 - (a.top + a.height / 2),
    scale: 0.1, rotation: -12, duration: 0.8, ease: "power3.in",
    onComplete: () => { c.remove(); gsap.fromTo(cartBtn, { scale: 1.2 }, { scale: 1, duration: 0.6, ease: "elastic.out(1,.4)" }); }
  });
}
