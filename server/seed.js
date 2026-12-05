// npm run seed : writes data/products.js into MongoDB. (The server also does this automatically on every start.)
import mongoose from "mongoose";
import { config } from "./config.js";
import { Product } from "./models/Product.js";
import { seedProducts } from "./data/products.js";

try {
  await mongoose.connect(config.mongoUri, { serverSelectionTimeoutMS: 8000 });
  const r = await Product.bulkWrite(seedProducts.map(p => ({ updateOne: { filter: { slug: p.slug }, update: { $set: p }, upsert: true } })));
  console.log(`Seeded "${mongoose.connection.name}": ${r.upsertedCount} added, ${r.modifiedCount} updated.`);
} catch (e) { console.error("Seed failed:", e.message); process.exitCode = 1; }
finally { await mongoose.disconnect(); }
