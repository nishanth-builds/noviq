import { Router } from "express";
import mongoose from "mongoose";
import { publicConfig } from "../config.js";
import { dbState, connectDbOnce } from "../db.js";
import { getProducts } from "../services/products.js";
import { wrap } from "../utils/helpers.js";

const r = Router();

r.get("/config", (_req, res) => res.json(publicConfig()));

r.get("/products", wrap(async (_req, res) => {
  await connectDbOnce().catch(() => {});
  res.json(await getProducts());
}));

// Open /api/health in the browser to see whether MongoDB is connected
r.get("/health", wrap(async (_req, res) => {
  await connectDbOnce().catch(() => {});
  res.json({ ok: true, db: dbState(), database: mongoose.connection.name || null });
}));

export default r;