import { Router } from "express";
import { config } from "../config.js";
import { TestDrive } from "../models/TestDrive.js";
import { requireDb } from "../middleware/requireDb.js";
import { getProducts } from "../services/products.js";
import { fail, makeRef, validateCustomer, wrap } from "../utils/helpers.js";

const r = Router();

r.post("/testdrives", requireDb, wrap(async (req, res) => {
  const b = req.body || {}, c = validateCustomer(b); if (c.error) return fail(res, c.error);
  if (!(await getProducts()).some(p => p.slug === b.model)) return fail(res, "Choose a headphone");
  if (!config.slots.includes(b.slot)) return fail(res, "Choose a time slot");

  const today = new Date(); today.setHours(0, 0, 0, 0);
  const last = new Date(today); last.setDate(last.getDate() + 60);
  const d = new Date(b.date + "T00:00:00");
  if (!/^\d{4}-\d{2}-\d{2}$/.test(b.date || "") || isNaN(d) || d < today || d > last) return fail(res, "Choose a date within the next 60 days");

  const drive = await TestDrive.create({ ...c, ref: makeRef("TD"), city: String(b.city || "").trim().slice(0, 60), model: b.model, date: b.date, slot: b.slot, notes: String(b.notes || "").trim().slice(0, 300) });
  console.log("[listening session]", drive.ref, drive.model, drive.date, drive.slot);
  res.status(201).json({ ref: drive.ref });
}));

export default r;
