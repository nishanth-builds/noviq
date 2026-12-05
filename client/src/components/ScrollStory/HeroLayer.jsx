import Button from "../Button/Button.jsx";
import { STATS } from "../../data/content.js";
import Backdrop from "./Backdrop.jsx";
import "./HeroLayer.css";

export default function HeroLayer({ onNavigate }) {
  return (
    <section className="stage__layer hero">
      <Backdrop />
      <div className="hero__logo-wrap"><h1 className="hero__logo"><span>NOVIQ</span></h1></div>
      {/* Page 2: headline + four numbers around the headphone */}
      <div className="hero__stats">
        <h2 className="hero__stats-title">Tuned for every beat</h2>
        {STATS.map(([label, value, unit], i) => (
          <div className={"statc statc--" + (i < 2 ? "l" : "r") + " statc--" + (i % 2 ? "b" : "t")} key={label}>
            <p><b className="statc__num" data-val={value}>{value}</b><span>{unit}</span></p>
            <small>{label}</small>
          </div>
        ))}
      </div>

      {/* Home-page extras: orbit ring, stage disc, callout pills, price. They fade out as the scroll story starts. */}
      <div className="hero__deco" aria-hidden="true">
        <div className="hero__disc" />
        <div className="hero__orbit-wrap"><svg className="hero__orbit" viewBox="0 0 800 340">
          <path id="orbit-path" className="hero__orbit-ring" pathLength="1" d="M 20 170 A 380 150 0 0 1 780 170 A 380 150 0 0 1 20 170" />
          <text className="hero__orbit-text"><textPath href="#orbit-path" startOffset="19%">• VIEW ON SCROLL 360° •</textPath></text>
        </svg></div>
        <span className="hero__tag hero__tag--1">Sturdy body</span>
        <span className="hero__tag hero__tag--2">Soft memory-foam cushions</span>
        <div className="hero__price"><small>From</small><b>₹7,999</b><small>Taxes included</small></div>
        <ul className="hero__spec"><li>Active noise cancelling</li><li>40 hr battery</li><li>Surround sound</li></ul>
      </div>

      <div className="hero__foot">
        <p>Next-level audio, designed for you. Deep bass, clear calls and neon-lit style. Built for the commute, the studio and everything in between.</p>
        <div className="hero__actions">
          <Button variant="solid" href="#shop" onClick={e => onNavigate(e, "shop")}>order now</Button>
          <Button href="#about" onClick={e => onNavigate(e, "about")}>Learn more</Button>
        </div>
      </div>
    </section>
  );
}
