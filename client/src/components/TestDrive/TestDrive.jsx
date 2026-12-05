import { useState } from "react";
import { post } from "../../utils/api.js";
import { isoDate } from "../../utils/format.js";
import Section from "../Section/Section.jsx";
import Field from "../Field/Field.jsx";
import Button from "../Button/Button.jsx";
import SuccessTick from "../SuccessTick/SuccessTick.jsx";
import "./TestDrive.css";

const EMPTY = { name: "", phone: "", email: "", city: "", model: "", date: "", slot: "", notes: "" };

export default function TestDrive({ products, config, defaultModel }) {
  const [f, setF] = useState(EMPTY);
  const [state, setState] = useState({ s: "idle", err: "", ref: "" });
  const set = k => e => setF(v => ({ ...v, [k]: e.target.value }));

  const submit = async e => {
    e.preventDefault(); setState({ s: "sending", err: "", ref: "" });
    try { const r = await post("/api/testdrives", { ...f, model: f.model || defaultModel }); setState({ s: "done", err: "", ref: r.ref }); }
    catch (er) { setState({ s: "idle", err: er.message, ref: "" }); }
  };

  return (
    <Section id="drive">
      <div className="drive">
        <div className="reveal">
          <p className="section__eyebrow">Listening session</p>
          <h2 className="section__title">Hear it before you buy it.</h2>
          <p className="drive__lead">Book a free 30-minute listening session at your nearest NOVIQ studio, or ask us to bring a pair to you. No obligation, no pressure.</p>
          <ul className="drive__perks"><li>Free, 30 minutes</li><li>Any colour, any time slot</li><li>We’ll confirm by phone</li></ul>
        </div>

        {state.s === "done" ? (
          <div className="drive__form drive__form--done reveal">
            <SuccessTick />
            <h3>You’re booked in</h3><p>Booking {state.ref}. We’ll call to confirm.</p>
            <Button variant="solid" onClick={() => { setState({ s: "idle", err: "", ref: "" }); setF(v => ({ ...v, date: "", slot: "", notes: "" })); }}>Book another</Button>
          </div>
        ) : (
          <form className="drive__form reveal" onSubmit={submit} noValidate>
            <Field label="Full name" value={f.name} onChange={set("name")} autoComplete="name" required />
            <Field label="Mobile number" value={f.phone} onChange={set("phone")} inputMode="tel" autoComplete="tel" required />
            <Field label="Email (optional)" type="email" value={f.email} onChange={set("email")} autoComplete="email" />
            <Field label="City" value={f.city} onChange={set("city")} autoComplete="address-level2" />
            <Field label="Headphone" as="select" value={f.model || defaultModel || ""} onChange={set("model")}>
              {products.map(p => <option key={p.slug} value={p.slug}>{p.name}</option>)}
            </Field>
            <Field label="Date" type="date" min={isoDate()} max={isoDate(new Date(Date.now() + 60 * 864e5))} value={f.date} onChange={set("date")} required />
            <Field full label="Time slot" as="select" value={f.slot} onChange={set("slot")} required>
              <option value="">Choose a slot</option>{(config.slots || []).map(s => <option key={s}>{s}</option>)}
            </Field>
            <Field full label="Anything we should know?" as="textarea" rows="2" value={f.notes} onChange={set("notes")} />
            {state.err && <p className="err drive__full">{state.err}</p>}
            <Button type="submit" variant="solid" wide className="drive__full" disabled={state.s === "sending"}>{state.s === "sending" ? "Booking…" : "Book my listening session"}</Button>
          </form>
        )}
      </div>
    </Section>
  );
}
