import { ensureDb } from "../db.js";
import { fail } from "../utils/helpers.js";

// Orders and bookings must never be lost, so refuse them (clearly) while MongoDB is down.
// It reconnects first, because serverless functions and sleeping hosts often wake up without a live connection.
export const requireDb = async (_req, res, next) =>
  (await ensureDb()) ? next() : fail(res, "We can’t take bookings right now. Please try again in a minute.", 503);
