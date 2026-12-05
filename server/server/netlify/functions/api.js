import serverless from "serverless-http";
import app from "../../app.js";
import { connectDB } from "../../db.js";

const run = serverless(app);

export const handler = async (event, context) => {
  context.callbackWaitsForEmptyEventLoop = false;
  await connectDB();
  return run(event, context);
};
