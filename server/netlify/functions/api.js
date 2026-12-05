import serverless from "serverless-http";
import app from "../../app.js";
import { connectDbOnce } from "../../db.js";

const run = serverless(app);

export const handler = async (event, context) => {
  context.callbackWaitsForEmptyEventLoop = false;
  // Netlify may pass the rewritten function path; Express routes live under /api
  event.path = (event.path || "").replace(/^\/\.netlify\/functions\/api/, "/api");
  try { await connectDbOnce(); } catch (e) { console.error("[mongo]", e.message); }
  return run(event, context);
};
