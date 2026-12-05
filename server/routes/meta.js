import { Router } from "express";
import mongoose from "mongoose";
import { publicConfig } from "../config.js";
import { dbState } from "../db.js";
import { getProducts } from "../services/products.js";
import { wrap } from "../utils/helpers.js";

const r = Router();
r.get("/config", (_req, res) => res.json(publicConfig()));
r.get("/products", wrap(async (_req, res) => res.json(await getProducts())));
// Open /api/health in the browser to see whether MongoDB is connected
r.get("/health", (_req, res) => res.json({ ok: true, db: dbState(), database: mongoose.connection.name || null }));
export default r;
