import mongoose from "mongoose";

const schema = new mongoose.Schema({
  ref: { type: String, required: true, unique: true },            // shown to the customer, also the Razorpay receipt
  items: [{ _id: false, slug: String, name: String, price: Number, qty: Number }],
  total: { type: Number, required: true },                         // full price of the cart
  due: { type: Number, required: true },                           // amount asked for online (booking amount or full)
  balance: { type: Number, default: 0 },                           // left to pay at delivery
  payMode: { type: String, enum: ["token", "full"], default: "full" },
  customer: { name: String, phone: String, email: String },
  address: { line: String, city: String, state: String, pincode: String },   // delivery address
  payMethod: { type: String, enum: ["online", "cod"], default: "online" },   // cod = cash on delivery
  // cod = cash on delivery order | pending_payment = placed without online payment, pay on delivery or at the studio | created = Razorpay started | paid = payment verified
  status: { type: String, enum: ["pending_payment", "cod", "created", "paid"], default: "pending_payment" },
  razorpayOrderId: { type: String, index: true, sparse: true },
  paymentId: String,
  paidAmount: Number
}, { timestamps: true });

export const Order = mongoose.model("Order", schema);
