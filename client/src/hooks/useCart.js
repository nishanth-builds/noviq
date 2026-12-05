import { useEffect, useState } from "react";

const KEY = "noviq-cart";

export function useCart(products) {
  const [cart, setCart] = useState(() => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } });
  useEffect(() => { try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch {} }, [cart]);

  const items = products.filter(p => cart[p.slug]).map(p => ({ ...p, qty: cart[p.slug] }));
  const count = items.reduce((n, i) => n + i.qty, 0);
  const total = items.reduce((n, i) => n + i.qty * i.price, 0);

  const setQty = (slug, qty) => setCart(c => { const n = { ...c }; qty > 0 ? (n[slug] = Math.min(99, qty)) : delete n[slug]; return n; });
  const add = slug => setCart(c => ({ ...c, [slug]: Math.min(99, (c[slug] || 0) + 1) }));
  const clear = () => setCart({});

  return { items, count, total, setQty, add, clear };
}
