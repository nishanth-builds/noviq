export const fail = (res, message, code = 400) => res.status(code).json({ error: message });

// Short human-friendly reference, e.g. NVQMJ3K9A2XQ
export const makeRef = prefix => prefix + Date.now().toString(36).toUpperCase() + Math.random().toString(36).slice(2, 4).toUpperCase();

// Lets route handlers be async without try/catch in every one
export const wrap = fn => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);

/** Same rules as the React forms. Returns { name, phone, email } or { error }. */
export function validateCustomer(b = {}) {
  const name = String(b.name || "").trim().slice(0, 80);
  const phone = String(b.phone || "").replace(/[\s-]/g, "").replace(/^(\+91|91|0)(?=\d{10}$)/, "");
  const email = String(b.email || "").trim().slice(0, 120);
  if (name.length < 2) return { error: "Please enter your name" };
  if (!/^[6-9]\d{9}$/.test(phone)) return { error: "Enter a valid 10-digit mobile number" };
  if (email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return { error: "That email doesn’t look right" };
  return { name, phone, email };
}

/** Delivery address. Returns { line, city, state, pincode } or { error }. */
export function validateAddress(b = {}) {
  const line = String(b.line || "").trim().slice(0, 200);
  const city = String(b.city || "").trim().slice(0, 80);
  const state = String(b.state || "").trim().slice(0, 80);
  const pincode = String(b.pincode || "").replace(/\s/g, "");
  if (line.length < 5) return { error: "Please enter your full delivery address" };
  if (city.length < 2) return { error: "Please enter your city" };
  if (state.length < 2) return { error: "Please enter your state" };
  if (!/^[1-9]\d{5}$/.test(pincode)) return { error: "Enter a valid 6-digit pincode" };
  return { line, city, state, pincode };
}
