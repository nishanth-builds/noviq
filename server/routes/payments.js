import { Router } from "express";
import crypto from "crypto";
import { config } from "../config.js";
import { Order } from "../models/Order.js";
import { requireDb } from "../middleware/requireDb.js";
import { priceCart } from "../services/products.js";
import { fail, makeRef, validateAddress, validateCustomer, wrap } from "../utils/helpers.js";

const r = Router();
const { keyId, secret, api } = config.razorpay;

// 1) Create a Razorpay order for the amount due.
//    The cart sends payMode: "token" (booking amount) or "full". The server decides what is allowed.
r.post("/payments/order", requireDb, wrap(async (req, res) => {
  if (!config.payments) return fail(res, "Online payments aren’t enabled on this server", 503);
  const customer = validateCustomer(req.body.customer); if (customer.error) return fail(res, customer.error);
  const address = validateAddress(req.body.address); if (address.error) return fail(res, address.error);
  const { lines, total, units } = await priceCart(req.body.items); if (!lines.length) return fail(res, "Cart is empty");

  const full = config.payMode === "full" || req.body.payMode === "full";
  const due = full ? total : Math.min(total, config.tokenAmount * units);
  const orderRef = makeRef("NVQ");

  let rz;
  try {
    const resp = await fetch(`${api}/orders`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: "Basic " + Buffer.from(`${keyId}:${secret}`).toString("base64") },
      body: JSON.stringify({ amount: due * 100, currency: "INR", receipt: orderRef, notes: { name: customer.name, phone: customer.phone } })
    });
    rz = await resp.json();
    if (!resp.ok) throw new Error(rz?.error?.description || "Razorpay rejected the order");
  } catch (e) { console.error("[razorpay]", e.message); return fail(res, "Couldn’t start the payment. Please try again.", 502); }

  await Order.create({ ref: orderRef, items: lines, total, due, balance: total - due, payMode: full ? "full" : "token", customer, address, payMethod: "online", status: "created", razorpayOrderId: rz.id });
  res.json({ razorpayOrderId: rz.id, amount: rz.amount, currency: rz.currency, keyId, orderRef, total, due });
}));

// 2) Verify the signature Razorpay returns. Only then is the order marked paid.
r.post("/payments/verify", requireDb, wrap(async (req, res) => {
  const { razorpay_order_id: oid, razorpay_payment_id: pid, razorpay_signature: sig } = req.body || {};
  if (!config.payments || !oid || !pid || !sig) return fail(res, "Invalid payment details");
  const expected = crypto.createHmac("sha256", secret).update(`${oid}|${pid}`).digest("hex");
  const a = Buffer.from(expected), b = Buffer.from(String(sig));
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return fail(res, "Payment signature didn’t match");

  const order = await Order.findOne({ razorpayOrderId: oid });
  if (!order) return fail(res, "Order not found", 404);
  Object.assign(order, { status: "paid", paymentId: pid, paidAmount: order.due });
  await order.save();
  res.json({ ok: true, paymentId: pid });
}));

export default r;
