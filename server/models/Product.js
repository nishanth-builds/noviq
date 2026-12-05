import mongoose from "mongoose";

const schema = new mongoose.Schema({
  slug: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  tagline: String,
  price: { type: Number, required: true, min: 0 },
  image: String,
  accent: String,
  featured: { type: Boolean, default: false }
});

export const Product = mongoose.model("Product", schema);
