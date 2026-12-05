import { Router } from "express";
import { Order } from "../models/Order.js";
import { requireDb } from "../middleware/requireDb.js";
import { priceCart } from "../services/products.js";
import { fail, makeRef, validateAddress, validateCustomer, wrap } from "../utils/helpers.js";

const r = Router();

// Cash on delivery (also the fallback when online payments aren't configured): records the order, customer pays the full amount on delivery.
r.post("/orders", requireDb, wrap(async (req, res) => {
  const customer = validateCustomer(req.body.customer); if (customer.error) return fail(res, customer.error);
  const address = validateAddress(req.body.address); if (address.error) return fail(res, address.error);
  const { lines, total } = await priceCart(req.body.items); if (!lines.length) return fail(res, "Cart is empty");
  const order = await Order.create({ ref: makeRef("NVQ"), items: lines, total, due: total, balance: total, payMode: "full", customer, address, payMethod: "cod", status: "cod" });
  res.status(201).json({ orderId: order.ref, total });
}));

export default r;
