import mongoose from "mongoose";
import { config } from "./config.js";
import { Product } from "./models/Product.js";
import { seedProducts } from "./data/products.js";

mongoose.set("strictQuery", true);

const STATES = { 0: "disconnected", 1: "connected", 2: "connecting", 3: "disconnecting" };
export const dbState = () => STATES[mongoose.connection.readyState] || "unknown";
export const dbReady = () => mongoose.connection.readyState === 1;

// Never print the password
const safeUri = uri => uri.replace(/\/\/([^:@/]+):([^@]+)@/, "//$1:****@");

function explain(err) {
  const m = String(err?.message || err);
  if (/bad auth|authentication failed/i.test(m)) return "Wrong username or password in MONGODB_URI.";
  if (/ENOTFOUND|querySrv|EREFUSED/i.test(m)) return "Can’t resolve the host. Check the cluster address in MONGODB_URI and your internet connection.";
  if (/ECONNREFUSED/i.test(m)) return "Nothing is listening at that address. Is MongoDB running?";
  if (/whitelist|IP|Server selection timed out|ReplicaSetNoPrimary/i.test(m)) return "Couldn’t reach the server. On Atlas: Network Access → allow your current IP address.";
  return m;
}

mongoose.connection.on("disconnected", () => console.warn("[mongo] disconnected"));
mongoose.connection.on("reconnected", () => console.log("[mongo] reconnected"));

let timer = null;
/** Connects to MongoDB. If it fails it keeps retrying every 10 s, and says why, so you always know the state. */
export async function connectDb() {
  console.log("[mongo] connecting to", safeUri(config.mongoUri));
  try {
    await mongoose.connect(config.mongoUri, { serverSelectionTimeoutMS: 8000 });
    console.log(`[mongo] connected ✔  database "${mongoose.connection.name}" on ${mongoose.connection.host}`);
    await syncProducts();
  } catch (err) {
    console.error("[mongo] ✖ connection failed:", explain(err));
    console.error("[mongo]   Orders and listening-session bookings are rejected until this works. Retrying in 10 s…");
    clearTimeout(timer);
    timer = setTimeout(connectDb, 10_000);
  }
}

/** data/products.js is the source of truth: add/update those products and remove any others (e.g. leftovers from an old database). */
async function syncProducts() {
  const slugs = seedProducts.map(p => p.slug);
  await Product.bulkWrite(seedProducts.map(p => ({ updateOne: { filter: { slug: p.slug }, update: { $set: p }, upsert: true } })));
  const r = await Product.deleteMany({ slug: { $nin: slugs } });
  console.log(`[mongo] products synced from data/products.js (${slugs.length} headphones${r.deletedCount ? `, removed ${r.deletedCount} old` : ""})`);
}

let once = null;
/** Serverless: connect once per warm instance (no retry loop, no product sync). */
export function connectDbOnce() {
  if (dbReady()) return Promise.resolve();
  if (!once) once = mongoose.connect(config.mongoUri, { serverSelectionTimeoutMS: 8000 }).catch(err => { once = null; throw err; });
  return once;
}
