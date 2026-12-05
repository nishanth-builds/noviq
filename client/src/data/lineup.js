// The five headphones fanned out on the "Sound" page, left to right. CENTER is the hero that flies into the shop.
// glow = the colour the whole stage (backdrop, arc, equaliser) takes on while that headphone is in the spotlight.
export const LINEUP = [
  { slug: "ivory",  name: "Ivory",  note: "Cream shell · ice-cyan glow",   glow: "#8ee9ff" },
  { slug: "cobalt", name: "Cobalt", note: "Deep blue · electric glow",     glow: "#2f8dff" },
  { slug: "ember",  name: "Ember",  note: "Black shell · red neon",        glow: "#ff3347" },
  { slug: "frost",  name: "Frost",  note: "Brushed silver · cool cyan",    glow: "#4fd8ff" },
  { slug: "merlot", name: "Merlot", note: "Wine red · cyan glow",          glow: "#d23fa6" }
].map(p => ({ ...p, image: `/img/${p.slug}.webp` }));
export const CENTER = 2;
