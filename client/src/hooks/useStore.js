import { useEffect, useState } from "react";
import { get } from "../utils/api.js";
import { FALLBACK_PRODUCTS, DEFAULT_CONFIG } from "../data/products.js";

export function useStore() {
  const [products, setProducts] = useState(FALLBACK_PRODUCTS);
  const [config, setConfig] = useState(DEFAULT_CONFIG);
  useEffect(() => { get("/api/products").then(d => Array.isArray(d) && d.length && setProducts(d)).catch(() => {}); }, []);
  useEffect(() => { get("/api/config").then(c => c && c.slots && setConfig(c)).catch(() => {}); }, []);
  return { products, config };
}
