import { ScrollTrigger } from "../../utils/gsap.js";
import { fmt } from "../../utils/format.js";
import Tilt from "../Tilt/Tilt.jsx";
import "./ProductCard.css";

/** One headphone colourway in the lineup. Every card (featured or not) lifts and tilts in 3D on hover. */
export default function ProductCard({ product, featured = false, onAdd }) {
  return (
    <article className={"card" + (featured ? " card--featured" : "")} style={{ "--c": product.accent }}>
      <Tilt className="card__media" max={16} scale={1.06} lift={-14}>
        <img src={product.image} alt={product.name} width="1000" height="747" onLoad={() => ScrollTrigger.refresh()} />
      </Tilt>
      <div className="card__info">
        <h3>{product.name}</h3>
        <span>{product.tagline}</span>
        <b>{fmt(product.price)}</b>
        <button onClick={e => onAdd(product, e.currentTarget.closest(".card").querySelector(".card__media"))}>Add to cart</button>
      </div>
    </article>
  );
}
