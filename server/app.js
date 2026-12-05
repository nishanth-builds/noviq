import express from "express";
import cors from "cors";
import { config } from "./config.js";
import meta from "./routes/meta.js";
import orders from "./routes/orders.js";
import payments from "./routes/payments.js";
import testdrives from "./routes/testdrives.js";

const app = express();
app.use(cors(config.clientOrigin ? { origin: config.clientOrigin } : undefined));
app.use(express.json({ limit: "50kb" }));

app.use("/api", meta, orders, payments, testdrives);
app.use("/api", (_req, res) => res.status(404).json({ error: "Not found" }));

// Any unexpected error becomes a clean JSON message (the React app shows it)
app.use((err, _req, res, _next) => {
  console.error("[error]", err);
  res.status(err.status || 500).json({ error: err.status && err.status < 500 ? err.message : "Something went wrong" });
});

export default app;
