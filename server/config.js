import "dotenv/config";
import path from "path";
import { fileURLToPath } from "url";

const env = process.env;
const here = (() => { try { return path.dirname(fileURLToPath(import.meta.url)); } catch { return process.cwd(); } })();
const int = (v, fallback, min = 1) => Math.max(min, parseInt(v) || fallback);

export const config = {
  port: int(env.PORT, 5000),
  // MONGODB_URI is the name used in .env; MONGO_URI is accepted too.
  mongoUri: env.MONGODB_URI || env.MONGO_URI || "mongodb://127.0.0.1:27017/noviq",
  clientOrigin: env.CLIENT_ORIGIN || "",
  // clientDist: env.CLIENT_DIST || path.join(path.dirname(fileURLToPath(import.meta.url)), "../client/dist"),
    clientDist: env.CLIENT_DIST || path.join(here, "../client/dist"),

  razorpay: { keyId: env.RAZORPAY_KEY_ID || "", secret: env.RAZORPAY_KEY_SECRET || "", api: env.RAZORPAY_API || "https://api.razorpay.com/v1" },
  payMode: env.PAY_MODE === "token" ? "token" : "full",
  tokenAmount: int(env.TOKEN_AMOUNT, 1000),   // booking amount per headphone (INR)
  refundDays: int(env.REFUND_DAYS, 7),

  slots: ["10:00-12:00", "12:00-14:00", "14:00-16:00", "16:00-18:00"]
};
config.payments = Boolean(config.razorpay.keyId && config.razorpay.secret);

// Exactly what the React app reads from GET /api/config
export const publicConfig = () => ({
  payments: config.payments, mode: config.payMode, tokenAmount: config.tokenAmount, refundDays: config.refundDays, slots: config.slots
});
