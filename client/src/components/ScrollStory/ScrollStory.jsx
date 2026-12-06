import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "../../utils/gsap.js";
import ShopLayer from "./ShopLayer.jsx";
import HeroLayer from "./HeroLayer.jsx";
import HeadphoneRide from "./HeadphoneRide.jsx";
import "./ScrollStory.css";

export default function ScrollStory({ products, onAdd, onNavigate }) {
  const root = useRef(null);
  const introPlayed = useRef(false);   // the page-load intro plays once, even if the effect below re-runs
  const lineup = products.map(p => p.slug + (p.featured ? "*" : "")).join(",");   // changes only when the lineup itself changes, not on every data refresh

  useEffect(() => {
    const q = s => root.current.querySelector(s);
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Where the flying headphone must land: centre of the featured card image
        const target = () => {
          const f = q(".card--featured .card__media").getBoundingClientRect(), s = root.current.getBoundingClientRect(), b = q(".ride__bike");
          return {
            x: f.left - s.left + f.width / 2 - (b.offsetLeft + b.offsetWidth / 2),
            y: f.top - s.top + f.height / 2 - (b.offsetTop + b.offsetHeight / 2),
            scale: f.width / b.offsetWidth
          };
        };

        gsap.set(".card:not(.card--featured)", { yPercent: 120, opacity: 0 });
        gsap.set(".card--featured .card__info", { opacity: 0, y: 20 });
        gsap.set(".card--featured img", { opacity: 0 });

        // Page-load intro (on wrapper elements so it never fights the scroll timeline)
        if (!introPlayed.current) {
          introPlayed.current = true;
          gsap.from(".hero__logo-wrap", { yPercent: 25, opacity: 0, duration: 1.1, ease: "power4.out" });
          gsap.from(".ride", { xPercent: -40, opacity: 0, duration: 1.3, ease: "power3.out", delay: 0.2 });
          gsap.from(".hero__foot > *", { y: 24, opacity: 0, stagger: 0.12, delay: 0.8 });
          gsap.from(".hero__orbit-ring", { strokeDashoffset: 1, duration: 1.8, ease: "power2.out", delay: 0.4 });
          gsap.from(".hero__orbit-text", { opacity: 0, duration: 1, delay: 1.2 });
          gsap.from(".hero__disc", { scaleX: 0.4, opacity: 0, duration: 1.2, ease: "power3.out", delay: 0.3 });
          gsap.from(".hero__tag", { scale: 0.6, opacity: 0, stagger: 0.18, duration: 0.7, ease: "back.out(1.7)", delay: 1 });
          gsap.from(".hero__price, .hero__spec", { y: 24, opacity: 0, stagger: 0.15, duration: 0.8, ease: "power3.out", delay: 1.1 });
        }

        gsap.set(".ride__bike", { autoAlpha: 1 });
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            id: "story", trigger: root.current, start: "top top", end: "+=300%", pin: true, scrub: 0.8, invalidateOnRefresh: true, refreshPriority: 1
          }
        });

        // 1. Hero to Sound page: wordmark leaves, headphone grows, backdrop + headline arrive
        tl.to(".hero__logo", { yPercent: -140, duration: 1 }, 0)
          .to(".hero__foot", { opacity: 0, y: 40, duration: 0.5 }, 0)
          .to(".hero__deco", { opacity: 0, y: 30, duration: 0.5 }, 0)
          .to(".hero__orbit", { scale: 1.05, yPercent: 4, duration: 1 }, 0.1)
          .to(".ride__bike", { scale: 1.05, yPercent: 4, duration: 1 }, 0.1)
          .fromTo(".ride__glow", { opacity: 0 }, { opacity: 0.55, duration: 1 }, 0.3)
          .fromTo(".backdrop", { opacity: 0 }, { opacity: 1, duration: 1 }, 0.2)
          .fromTo(".backdrop__slab", { xPercent: -40 }, { xPercent: 0, duration: 1 }, 0.2)
          .fromTo(".hero__stats", { opacity: 0 }, { opacity: 1, duration: 0.5 }, 0.5)
          .from(".hero__stats-title", { y: -30, duration: 0.8 }, 0.5)
          .from(".statc--l", { x: -70, opacity: 0, stagger: 0.2, duration: 0.8, ease: "power3.out" }, 0.7)
          .from(".statc--r", { x: 70, opacity: 0, stagger: 0.2, duration: 0.8, ease: "power3.out" }, 0.8)
          .from(".statc__num", { textContent: 0, snap: { textContent: 1 }, duration: 1.2, stagger: 0.15 }, 0.8)

        // 2. Hold the Sound page
          .to({}, { duration: 0.6 }, 1.5)

        // 3. Sound page to Products: headphone glides down into the lineup
          .to(".hero__stats", { yPercent: -20, opacity: 0, duration: 0.8 }, 2.2)
          .to(".backdrop", { opacity: 0, duration: 0.8 }, 2.2)
          .to(".ride__glow", { opacity: 0, duration: 0.8 }, 2.2)
          .to(".ride__bike", { x: () => target().x, y: () => target().y, yPercent: 0, scale: () => target().scale, duration: 1.6, ease: "power2.inOut" }, 2.2)
          .to(".card:not(.card--featured)", { yPercent: 0, opacity: 1, stagger: 0.15, duration: 1, ease: "power3.out" }, 3.0)
          .fromTo(".shop__title", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.8, ease: "power3.out" }, 3.1)
          .set(".card--featured img", { opacity: 1 }, 3.8)
          .set(".ride__bike", { autoAlpha: 0 }, 3.8)
          .to(".card--featured .card__info", { opacity: 1, y: 0, duration: 0.5 }, 3.8)
          .to({}, { duration: 0.6 }, 4.3);
      });
    }, root);
    return () => { ctx.revert(); mm.revert(); };
  }, [lineup]);

  return (
    <main className="stage" id="top" ref={root}>
      <ShopLayer products={products} onAdd={onAdd} />
      <HeroLayer onNavigate={onNavigate} />
      <HeadphoneRide />
    </main>
  );
}
