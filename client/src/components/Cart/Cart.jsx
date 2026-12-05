import { useEffect, useRef, useState } from "react";
import { gsap } from "../../utils/gsap.js";
import { fmt } from "../../utils/format.js";
import { post } from "../../utils/api.js";
import Button from "../Button/Button.jsx";
import Field from "../Field/Field.jsx";
import SuccessTick from "../SuccessTick/SuccessTick.jsx";
import CartLine from "./CartLine.jsx";
import "./Cart.css";

const loadRazorpay = () => new Promise((ok, fail) => {
  if (window.Razorpay) return ok();
  const s = document.createElement("script");
  s.src = "https://checkout.razorpay.com/v1/checkout.js";
  s.onload = ok; s.onerror = () => fail(new Error("Couldn’t load the payment window. Check your connection."));
  document.body.appendChild(s);
});

export default function Cart({ config, open, onClose, items, total, setQty, clear, onBrowse }) {
  const totalEl = useRef(null), shown = useRef(0);
  const [me, setMe] = useState({ name: "", phone: "", email: "" });
  const [status, setStatus] = useState("idle"); // idle | sending | done
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);
  const [addr, setAddr] = useState({ line: "", city: "", state: "", pincode: "" });
  const [method, setMethod] = useState("online"); // "online" | "cod"
  const [payMode, setPayMode] = useState("token"); // "token" = booking amount, "full" = whole price

  const units = items.reduce((n, i) => n + i.qty, 0);
  const booking = Math.min(total, config.tokenAmount * units);
  const online = config.payments && method === "online";            // false = cash on delivery
  const canChoose = online && config.mode !== "full";               // booking amount is offered
  const payFull = !canChoose || payMode === "full";
  const due = online && !payFull ? booking : total;
  const refundDays = config.refundDays || 7;

  useEffect(() => {
    if (!open) return;
    if (status === "done") { setStatus("idle"); setResult(null); }
    setError("");
    const t = setTimeout(() => gsap.from(".cart__line", { x: 40, opacity: 0, stagger: 0.08, duration: 0.5, ease: "power3.out" }), 120);
    const esc = e => e.key === "Escape" && onClose();
    window.addEventListener("keydown", esc);
    return () => { clearTimeout(t); window.removeEventListener("keydown", esc); };
  }, [open]);

  useEffect(() => {
    const o = { v: shown.current };
    const tw = gsap.to(o, { v: total, duration: 0.5, ease: "power2.out", onUpdate: () => { shown.current = o.v; if (totalEl.current) totalEl.current.textContent = fmt(o.v); } });
    return () => tw.kill();
  }, [total, open, status]);

  const finish = r => { setResult(r); clear(); setStatus("done"); };

  const checkout = async () => {
    setError("");
    if (me.name.trim().length < 2) return setError("Please enter your name");
    if (!/^[6-9]\d{9}$/.test(me.phone.replace(/[\s-]/g, "").replace(/^(\+91|91|0)(?=\d{10}$)/, ""))) return setError("Enter a valid 10-digit mobile number");
    if (addr.line.trim().length < 5) return setError("Please enter your full delivery address");
    if (addr.city.trim().length < 2) return setError("Please enter your city");
    if (addr.state.trim().length < 2) return setError("Please enter your state");
    if (!/^[1-9]\d{5}$/.test(addr.pincode.replace(/\s/g, ""))) return setError("Enter a valid 6-digit pincode");
    setStatus("sending");
    const body = { items: items.map(i => ({ slug: i.slug, qty: i.qty })), customer: me, address: addr, payMode: payFull ? "full" : "token" };
    try {
      if (!online) {                                // cash on delivery (or no gateway configured): record the order
        const r = await post("/api/orders", body);
        return finish({ ref: r.orderId, paid: false, cod: true, total: r.total });
      }
      const o = await post("/api/payments/order", body);
      await loadRazorpay();
      const rz = new window.Razorpay({
        key: o.keyId, amount: o.amount, currency: o.currency, order_id: o.razorpayOrderId,
        name: "NOVIQ", description: `${units} headphone${units > 1 ? "s" : ""}${!payFull ? " · booking amount" : ""}`,
        prefill: { name: me.name, contact: me.phone, email: me.email }, theme: { color: "#a855f7" },
        modal: { ondismiss: () => setStatus("idle") },
        handler: async res => {
          try { const v = await post("/api/payments/verify", res); finish({ ref: o.orderRef, paid: true, paymentId: v.paymentId, paidAmount: o.due, total: o.total }); }
          catch { setStatus("idle"); setError("Your payment went through but we couldn’t confirm it. Please keep this payment ID and contact us: " + res.razorpay_payment_id); }
        }
      });
      rz.on("payment.failed", r => { setStatus("idle"); setError(r.error?.description || "Payment failed. You haven’t been charged."); });
      rz.open();
    } catch (e) { setStatus("idle"); setError(e.message); }
  };

  const setA = k => e => setAddr(a => ({ ...a, [k]: e.target.value }));
  const set = k => e => setMe(m => ({ ...m, [k]: e.target.value }));

  return (
    <>
      <div className={"cart-overlay" + (open ? " is-open" : "")} onClick={onClose} />
      <aside className={"cart" + (open ? " is-open" : "")} aria-hidden={!open} aria-label="Shopping cart">
        <header className="cart__head"><h2>Your cart</h2><button className="cart__close" onClick={onClose} aria-label="Close cart">&times;</button></header>

        {status === "done" ? (
          <div className="cart__state">
            <SuccessTick />
            <h3>{result?.paid ? "Payment received" : "Order placed"}</h3>
            <p>Order {result?.ref}</p>
            {result?.paid
              ? <p>{fmt(result.paidAmount)} paid · ID {result.paymentId}{result.total > result.paidAmount && <><br />Balance {fmt(result.total - result.paidAmount)} due at delivery</>}</p>
              : <p>{fmt(result?.total || 0)} · pay cash on delivery.<br />We’ll call you to confirm your address.</p>}
            <Button variant="solid" onClick={onClose}>Keep shopping</Button>
          </div>
        ) : items.length === 0 ? (
          <div className="cart__state"><p>Your cart is empty. Pick a pair to get started.</p><Button variant="solid" href="#shop" onClick={onBrowse}>Browse headphones</Button></div>
        ) : (
          <>
            <ul className="cart__lines">{items.map(i => <CartLine key={i.slug} item={i} setQty={setQty} />)}</ul>
            <footer className="cart__foot">
              <div className="cart__who">
                <Field placeholder="Full name" autoComplete="name" value={me.name} onChange={set("name")} />
                <Field placeholder="Mobile number" inputMode="tel" autoComplete="tel" value={me.phone} onChange={set("phone")} />
                <Field full placeholder="Email (optional)" type="email" autoComplete="email" value={me.email} onChange={set("email")} />
              </div>
              <div className="cart__addr">
                <p className="cart__legend">Delivery address</p>
                <Field full placeholder="House no., street, area" autoComplete="street-address" value={addr.line} onChange={setA("line")} />
                <Field placeholder="City" autoComplete="address-level2" value={addr.city} onChange={setA("city")} />
                <Field placeholder="State" autoComplete="address-level1" value={addr.state} onChange={setA("state")} />
                <Field full placeholder="Pincode" inputMode="numeric" maxLength={6} autoComplete="postal-code" value={addr.pincode} onChange={setA("pincode")} />
              </div>
              {config.payments && (
                <div className="cart__modes" role="radiogroup" aria-label="Payment method">
                  <button role="radio" aria-checked={method === "online"} className={"cart__mode" + (method === "online" ? " is-on" : "")} onClick={() => setMethod("online")}>
                    <b>Pay online</b><span>UPI, cards, net banking</span>
                  </button>
                  <button role="radio" aria-checked={method === "cod"} className={"cart__mode" + (method === "cod" ? " is-on" : "")} onClick={() => setMethod("cod")}>
                    <b>Cash on delivery</b><span>Pay when it arrives</span>
                  </button>
                </div>
              )}
              {canChoose && booking < total && (
                <div className="cart__modes" role="radiogroup" aria-label="Payment option">
                  <button role="radio" aria-checked={!payFull} className={"cart__mode" + (!payFull ? " is-on" : "")} onClick={() => setPayMode("token")}>
                    <b>Book for {fmt(booking)}</b><span>Balance at delivery</span>
                  </button>
                  <button role="radio" aria-checked={payFull} className={"cart__mode" + (payFull ? " is-on" : "")} onClick={() => setPayMode("full")}>
                    <b>Pay full {fmt(total)}</b><span>Nothing due later</span>
                  </button>
                </div>
              )}
              <div className="cart__sum"><span>Total</span><b ref={totalEl}>{fmt(total)}</b></div>
              {online && due < total && <div className="cart__sum cart__sum--sub"><span>Pay now (booking amount)</span><b>{fmt(due)}</b></div>}
              {error && <p className="err">{error}</p>}
              <Button variant="solid" wide disabled={status === "sending"} onClick={checkout}>
                {status === "sending" ? "Please wait…" : online ? `Pay ${fmt(due)} securely` : "Place order (Cash on delivery)"}
              </Button>
              {online && due < total && <p className="cart__refund">Booking amount is fully refundable if you cancel within {refundDays} days.</p>}
              <p className="cart__note">{online ? "UPI, cards, net banking and wallets via Razorpay." : "Pay the full amount in cash when your order is delivered."}</p>
              <button className="cart__clear" onClick={clear}>Empty cart</button>
            </footer>
          </>
        )}
      </aside>
    </>
  );
}
