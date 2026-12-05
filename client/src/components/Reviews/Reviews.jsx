import { REVIEWS } from "../../data/content.js";
import Section from "../Section/Section.jsx";
import "./Reviews.css";

const avg = (REVIEWS.reduce((n, r) => n + r.stars, 0) / REVIEWS.length).toFixed(1);
const Stars = ({ n }) => <span className="stars" role="img" aria-label={n + " out of 5 stars"}>{"★".repeat(n)}<i>{"★".repeat(5 - n)}</i></span>;

export default function Reviews() {
  return (
    <Section id="reviews" eyebrow="Reviews" title="Loved by people who listen closely.">
      <p className="reviews__score reveal"><b>{avg}</b><Stars n={Math.round(avg)} /><span>from {REVIEWS.length} early listeners</span></p>
      <div className="reviews__grid">
        {REVIEWS.map((r, i) => (
          <figure className="review reveal" data-delay={(i % 3) * 0.1} key={r.name}>
            <Stars n={r.stars} />
            <blockquote>{r.text}</blockquote>
            <figcaption><span className="review__av">{r.name[0]}</span><b>{r.name}</b><small>{r.city} · {r.tag}</small></figcaption>
          </figure>
        ))}
      </div>
    </Section>
  );
}
