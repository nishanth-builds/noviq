import express from "express";
import cors from "cors";
import path from "path";
import { config } from "./config.js";
import { connectDb } from "./db.js";
import meta from "./routes/meta.js";
import orders from "./routes/orders.js";
import payments from "./routes/payments.js";
import testdrives from "./routes/testdrives.js";

const app = express();
app.use(cors(config.clientOrigin ? { origin: config.clientOrigin } : undefined));
app.use(express.json({ limit: "50kb" }));

app.use("/api", meta, orders, payments, testdrives);
app.use("/api", (_req, res) => res.status(404).json({ error: "Not found" }));

// Production: serve the built React app from ../client/dist
app.use(express.static(config.clientDist));
app.get("*", (_req, res, next) => res.sendFile(path.join(config.clientDist, "index.html"), e => e && next()));

// Any unexpected error becomes a clean JSON message (the React app shows it)
app.use((err, _req, res, _next) => {
  console.error("[error]", err);
  res.status(err.status || 500).json({ error: err.status && err.status < 500 ? err.message : "Something went wrong" });
});

app.listen(config.port, () => {
  const mode = config.payments ? `Razorpay ${config.razorpay.keyId.startsWith("rzp_live") ? "LIVE" : "TEST"}, ${config.payMode} mode, booking ₹${config.tokenAmount}/headphone` : "online payments OFF (orders recorded, pay on delivery or at the studio)";
  console.log(`[api] listening on :${config.port}  ·  ${mode}`);
  connectDb();
});
