import { dbReady } from "../db.js";
import { fail } from "../utils/helpers.js";

// Orders and bookings must never be lost, so refuse them (clearly) while MongoDB is down.
export const requireDb = (_req, res, next) =>
  dbReady() ? next() : fail(res, "We can’t take bookings right now. Please try again in a minute.", 503);
