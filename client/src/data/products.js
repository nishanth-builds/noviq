// Used until /api/products answers (or if it never does).
// Order = order on the page. The "featured" one is the hero headphone that lands in the lineup.
export const FALLBACK_PRODUCTS = [
  ["black",  "#7d838c", 7999, false],
  ["violet", "#a855f7", 8499, true],
  ["blue",   "#19d3e6", 8499, false],
  ["red",    "#ff2d3f", 8499, false]
].map(([slug, accent, price, featured]) => ({
  slug, accent, price, featured, name: "NOVIQ " + slug[0].toUpperCase() + slug.slice(1),
  tagline: "40 hr battery · Active noise cancelling", image: `${import.meta.env.BASE_URL}img/${slug}.webp`
}));

export const DEFAULT_CONFIG = { payments: false, mode: "full", tokenAmount: 1000, refundDays: 7, slots: ["10:00-12:00", "12:00-14:00", "14:00-16:00", "16:00-18:00"] };
