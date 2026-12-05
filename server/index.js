import path from "path";
import express from "express";
import app from "./app.js";
import { config } from "./config.js";
import { connectDb } from "./db.js";

// Local / own-server mode: also serve the built React app from ../client/dist
app.use(express.static(config.clientDist));
app.get("*", (_req, res, next) => res.sendFile(path.join(config.clientDist, "index.html"), e => e && next()));

app.listen(config.port, () => {
  const mode = config.payments ? `Razorpay ${config.razorpay.keyId.startsWith("rzp_live") ? "LIVE" : "TEST"}, ${config.payMode} mode, booking Rs ${config.tokenAmount}/headphone` : "online payments OFF (orders recorded, pay on delivery or at the studio)";
  console.log(`[api] listening on :${config.port}  -  ${mode}`);
  connectDb();
});
