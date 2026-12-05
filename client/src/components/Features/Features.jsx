import { FEATURES } from "../../data/content.js";
import Section from "../Section/Section.jsx";
import "./Features.css";

export default function Features() {
  return (
    <Section id="features" eyebrow="Features" title="Built to be ridden every day.">
      <div className="features__grid">
        {FEATURES.map(([title, text, paths], i) => (
          <article className="feature reveal" data-delay={(i % 3) * 0.1} key={title}>
            <svg viewBox="0 0 24 24" aria-hidden="true">{paths.map((d, k) => <path key={k} d={d} />)}</svg>
            <h3>{title}</h3><p>{text}</p>
          </article>
        ))}
      </div>
    </Section>
  );
}
