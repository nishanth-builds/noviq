# NOVIQ on Netlify (`feature/live-site`)

This branch deploys the whole store to Netlify: the React site is served as static files, and the Express API runs as a **Netlify Function**. Orders, cash on delivery, Razorpay payments and bookings all work from one site.

Live site: https://noviq-headphones.netlify.app

## How it fits together

```
Browser
  |-- static files ------> client/dist            (built by Vite)
  `-- /api/*  -----------> Netlify Function "api"  (server/netlify/functions/api.mjs)
                              |-- Express app     (server/app.js)
                              |-- MongoDB Atlas   (MONGODB_URI)
                              `-- Razorpay API    (RAZORPAY_KEY_*)
```

A Netlify Function starts when a request arrives and is frozen afterwards, so it can wake up without a database connection. `server/db.js` therefore reconnects on demand (`ensureDb`) instead of connecting once.

## Settings the deployment needs

Put these in `netlify.toml` at the repository root. Compare with yours before changing it.

```toml
[build]
  command = "cd client && npm install && npm run build"
  publish = "client/dist"

[functions]
  directory = "server/netlify/functions"
  node_bundler = "esbuild"

[[redirects]]
  from = "/api/*"
  to = "/.netlify/functions/api/:splat"
  status = 200

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

`api.mjs` rewrites `/.netlify/functions/api/...` back to `/api/...` so the Express routes match.

## Environment variables

Netlify never sees your local `.env`. Add these in **Site configuration, Environment variables**:

| Name | Value |
|---|---|
| `MONGODB_URI` | Atlas connection string, ending in `/noviq` |
| `RAZORPAY_KEY_ID` | Razorpay key ID (test key until you go live) |
| `RAZORPAY_KEY_SECRET` | Razorpay secret |
| `PAY_MODE` | `full` |
| `TOKEN_AMOUNT` | `1000` |
| `REFUND_DAYS` | `7` |

Without `MONGODB_URI` the API falls back to a local database that does not exist on Netlify, and every order fails.

## MongoDB Atlas

1. **Network Access**: add `0.0.0.0/0`. Netlify Functions run on changing IP addresses, so a fixed list causes random failures.
2. **Database Access**: use a user whose password has only letters and numbers, or URL-encode symbols (`@` becomes `%40`, `#` becomes `%23`).
3. Run `npm run seed` once from your computer (in `server`) so the products exist.

## Deploy steps

1. Push this branch, or merge it into `main` (Netlify builds the branch you choose under Site configuration, Build and deploy).
2. In Netlify choose **Add new site, Import an existing project**, and pick the `noviq` repository.
3. Confirm the build command, publish folder and functions folder match the settings above.
4. Add the environment variables, then deploy.
5. Open `https://YOUR-SITE.netlify.app/api/health`. It should show `"db":"connected"`.
6. Place a Cash on delivery order, then a test payment with Razorpay test keys. Check the `orders` collection in Atlas.

Every push to the connected branch redeploys the site.

## Troubleshooting

| What you see | Likely cause and fix |
|---|---|
| "We can't take bookings right now" (503) | MongoDB isn't connected. Open `/api/health` and read the `problem` text. Check `MONGODB_URI`, the Atlas password and Network Access. |
| "Your payment went through but we couldn't confirm it" | The confirmation request failed, usually the same database problem. The payment ID shown is in your Razorpay dashboard. Fix the database, then check the order in Atlas. |
| First order after a quiet period is slow | Cold start. The function reconnects to MongoDB, which takes a few seconds. |
| Function times out | Netlify's default limit is 10 seconds. Keep `serverSelectionTimeoutMS` at 6000 or lower in `server/db.js`. |
| `/api/...` returns the home page | The `/api/*` redirect is missing or placed after the catch-all `/*` redirect. |
| Images or scripts missing | The site is being opened under a sub-path. Only the GitHub Pages build uses `VITE_BASE`. On Netlify leave it unset. |

## Test locally the Netlify way

```bash
npm install -g netlify-cli
netlify dev
```

This runs the client and the function together, reading `server/.env`.

## Security

- Do not commit `.env`. Use Netlify's environment variables for secrets.
- Switch to Razorpay live keys only after test payments work end to end, and set `CLIENT_ORIGIN` to your site's address.
- Replace the sample reviews with real customer reviews before showing them publicly.
