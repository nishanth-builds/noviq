import mongoose from "mongoose";

const schema = new mongoose.Schema({
  ref: { type: String, required: true, unique: true },
  name: String, phone: String, email: String, city: String,
  model: String,                // product slug
  date: String,                 // YYYY-MM-DD
  slot: String,
  notes: String
}, { timestamps: true });

export const TestDrive = mongoose.model("TestDrive", schema);
