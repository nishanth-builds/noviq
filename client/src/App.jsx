import { useEffect, useRef, useState } from "react";
import { useStore } from "./hooks/useStore.js";
import { useCart } from "./hooks/useCart.js";
import { scrollToSection } from "./utils/scroll.js";
import { flyToCart } from "./utils/flyToCart.js";
import Navbar from "./components/Navbar/Navbar.jsx";
import ScrollStory from "./components/ScrollStory/ScrollStory.jsx";
import Trust from "./components/Trust/Trust.jsx";
import Features from "./components/Features/Features.jsx";
import Specs from "./components/Specs/Specs.jsx";
import Reviews from "./components/Reviews/Reviews.jsx";
import Faq from "./components/Faq/Faq.jsx";
import TestDrive from "./components/TestDrive/TestDrive.jsx";
import Footer from "./components/Footer/Footer.jsx";
import Cart from "./components/Cart/Cart.jsx";
import "./App.css";

export default function App() {
  const cartBtn = useRef(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [selectedSlug, setSelectedSlug] = useState(null); // colour picked in Specs, reused by the booking form
  const { products, config } = useStore();
  const cart = useCart(products);
  const selected = products.find(p => p.slug === selectedSlug) || products.find(p => p.featured) || products[0];

  useEffect(() => { document.body.style.overflow = cartOpen ? "hidden" : ""; }, [cartOpen]);

  const go = (e, where) => { e.preventDefault(); scrollToSection(where); };
  const addToCart = (product, mediaEl) => { cart.add(product.slug); flyToCart(mediaEl, cartBtn.current); };

  return (
    <>
      <Navbar count={cart.count} cartRef={cartBtn} onNavigate={go} onCart={() => setCartOpen(true)} />
      <ScrollStory products={products} onAdd={addToCart} onNavigate={go} />

      <div className="below">
        <Trust />
        <Features />
        <Specs products={products} selected={selected} onSelect={setSelectedSlug} />
        {/* <Reviews /> */}
        <TestDrive products={products} config={config} defaultModel={selected?.slug} />
        <Faq />
      </div>
      <Footer />

      <Cart config={config} open={cartOpen} onClose={() => setCartOpen(false)} items={cart.items} total={cart.total}
        setQty={cart.setQty} clear={cart.clear} onBrowse={e => { setCartOpen(false); go(e, "shop"); }} />
    </>
  );
}
