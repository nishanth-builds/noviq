import { fmt } from "../../utils/format.js";

export default function CartLine({ item, setQty }) {
  return (
    <li className="cart__line">
      <img src={item.image} alt="" />
      <div>
        <h4>{item.name}</h4><small>{fmt(item.price)}</small>
        <div className="cart__qty">
          <button onClick={() => setQty(item.slug, item.qty - 1)} aria-label={"Remove one " + item.name}>−</button>
          <span>{item.qty}</span>
          <button onClick={() => setQty(item.slug, item.qty + 1)} aria-label={"Add one " + item.name}>+</button>
        </div>
      </div>
      <b>{fmt(item.price * item.qty)}</b>
      <button className="cart__rm" onClick={() => setQty(item.slug, 0)} aria-label={"Remove " + item.name}>&times;</button>
    </li>
  );
}
