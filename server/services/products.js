import { Product } from "../models/Product.js";
import { dbReady } from "../db.js";
import { seedProducts } from "../data/products.js";

const ORDER = seedProducts.map(p => p.slug);
const byOrder = (a, b) => ORDER.indexOf(a.slug) - ORDER.indexOf(b.slug);

/** Products from MongoDB; if the DB is down the site still shows the built-in list. */
export async function getProducts() {
  const list = dbReady() ? await Product.find().select("-_id -__v").lean() : seedProducts;
  return [...list].sort(byOrder);
}

/** Prices always come from the server, never from the browser. */
export async function priceCart(items) {
  const list = await getProducts(), lines = [];
  let total = 0, units = 0;
  for (const it of Array.isArray(items) ? items : []) {
    const p = list.find(x => x.slug === it.slug);
    const qty = Math.min(99, Math.max(1, parseInt(it.qty) || 0));
    if (!p) continue;
    lines.push({ slug: p.slug, name: p.name, price: p.price, qty });
    total += p.price * qty; units += qty;
  }
  return { lines, total, units };
}
