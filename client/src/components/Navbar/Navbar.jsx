import Logo from "../Logo/Logo.jsx";
import "./Navbar.css";

const LINKS = [["Home", "top", "home"], ["Shop", "shop", "shop"], ["Features", "features", "features"], ["Specs", "specs", "specs"], ["Listen", "drive", "drive"]];

export default function Navbar({ count, cartRef, onNavigate, onCart }) {
  return (
    <nav className="nav">
      <a className="nav__brand" href="#top" onClick={e => onNavigate(e, "home")}><Logo />NOVIQ</a>
      <ul className="nav__links">
        {LINKS.map(([label, hash, where]) => <li key={where}><a href={"#" + hash} onClick={e => onNavigate(e, where)}>{label}</a></li>)}
        <li><a href="mailto:nishanthirtt@gmail.com">Contact</a></li>
      </ul>
      <button className="nav__cart" ref={cartRef} onClick={onCart}>Cart ({count})</button>
    </nav>
  );
}
