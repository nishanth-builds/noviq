import { FAQ } from "../../data/content.js";
import Section from "../Section/Section.jsx";
import "./Faq.css";

export default function Faq() {
  return (
    <Section id="faq" eyebrow="FAQ" title="Questions, answered.">
      <div className="faq">
        {FAQ.map(([q, a], i) => (
          <details className="faq__item reveal" data-delay={i * 0.05} key={q}>
            <summary>{q}<span aria-hidden="true" /></summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}
