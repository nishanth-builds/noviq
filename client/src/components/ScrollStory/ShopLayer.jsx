import ProductCard from "../ProductCard/ProductCard.jsx";
import "./ShopLayer.css";

export default function ShopLayer({ products, onAdd }) {
  return (
    <section className="stage__layer shop">
      <h2 className="shop__title">Choose your style.</h2>
      <div className="shop__row">
        {products.map(p => <ProductCard key={p.slug} product={p} featured={!!p.featured} onAdd={onAdd} />)}
      </div>
    </section>
  );
}
