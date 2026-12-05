# NOVIQ headphones site

A full-stack store for NOVIQ headphones: a scroll-driven React storefront with a cart, online payments through Razorpay, and free listening-session bookings, backed by an Express + MongoDB API.

**Live site:** https://noviq-headphones.netlify.app

## Features

- Animated product pages built with React and GSAP (scroll story, specs, features)
- Product catalogue served from MongoDB, kept in sync with `server/data/products.js`
- Cart and order placement
- Razorpay payments, either full payment or a per-headphone booking amount (`PAY_MODE`)
- Free 30-minute listening sessions with date and time-slot booking
- Clean JSON errors from the API, shown in the UI
- Runs locally as two processes, or deploys to Netlify as a static site plus one serverless function

## Tech stack

| Layer | Tools |
|---|---|
| Client | React, Vite, GSAP |
| Server | Node.js 18+, Express, Mongoose, cors, dotenv |
| Database | MongoDB (Atlas or local) |
| Payments | Razorpay |
| Hosting | Netlify (site and API function), GitHub Pages (static front end only) |

## Project structure

```
noviq/
  client/                    React + GSAP front end
    src/                     components, data, hooks, styles, utils
    vite.config.js           dev proxy: /api -> http://localhost:5000
  server/                    Express + MongoDB API
    app.js                   Express app and routes (no listen)
    index.js                 local / own-server startup, also serves client/dist
    config.js                reads environment variables
    db.js                    MongoDB connection (retrying locally, cached on Netlify)
    models/ routes/ services/ utils/ data/
    netlify/functions/api.mjs   wraps app.js as a Netlify Function
    seed.js                  loads the products
  netlify.toml               build settings and /api redirect
```

## Run locally

You need Node.js 18 or newer and a MongoDB connection string (a free Atlas cluster works).

**Terminal 1: server**

```bash
cd server
npm install
cp .env.example .env        # Windows: copy .env.example .env
# edit .env and set MONGODB_URI
npm run dev
```

**Terminal 2: client**

```bash
cd client
npm install
npm run dev                 # open http://localhost:5173
```

The client forwards `/api` requests to the server on port 5000 (see `client/vite.config.js`). On startup the server connects to MongoDB and syncs the products from `server/data/products.js`. Use `npm run seed` in `server/` to load them on demand.

### Production build on your own server

```bash
cd client && npm run build
cd ../server && npm start   # serves client/dist and the API together
```

## Environment variables

Set these in `server/.env` locally, and in your host's dashboard when deployed. Never commit `.env`.

| Variable | Purpose | Default |
|---|---|---|
| `MONGODB_URI` | MongoDB connection string (`MONGO_URI` also works) | `mongodb://127.0.0.1:27017/noviq` |
| `RAZORPAY_KEY_ID` | Razorpay key ID (public) | empty: online payments off |
| `RAZORPAY_KEY_SECRET` | Razorpay secret, server only | empty: online payments off |
| `PAY_MODE` | `full` or `token` (booking amount only) | `full` |
| `TOKEN_AMOUNT` | Booking amount per headphone, in INR | `1000` |
| `REFUND_DAYS` | Refund window in days | `7` |
| `PORT` | Local server port | `5000` |
| `CLIENT_ORIGIN` | Restrict CORS to this origin | any origin |
| `CLIENT_DIST` | Path to the built client | `../client/dist` |

Without the Razorpay keys the API still records orders, as pay on delivery or at the studio.

Only variables starting with `VITE_` are visible to the client build, and they end up in public JavaScript. Keep secrets out of them.

## Deploy to Netlify (site and API)

`netlify.toml` builds the client, packages `server/netlify/functions/api.mjs` as a function, and redirects `/api/*` to it.

1. Import the repo in Netlify and leave Base directory, Build command and Publish directory empty, so `netlify.toml` is used.
2. Add the environment variables above. Tick **Contains secret values** for `MONGODB_URI` and `RAZORPAY_KEY_SECRET`.
3. Add `SECRETS_SCAN_OMIT_KEYS` with the non-secret keys (`PAY_MODE,TOKEN_AMOUNT,REFUND_DAYS,RAZORPAY_KEY_ID`) so Netlify's scanner does not flag ordinary values such as `1000` or `full`.
4. In MongoDB Atlas, open Network Access and allow `0.0.0.0/0`, because Netlify uses changing IP addresses.
5. Do not set `VITE_BASE`. The site is served from `/`.
6. Seed once from your own machine with the same `MONGODB_URI`: run `npm start` in `server/`, wait for `products synced`, then stop it.

Test the API at `/api/products` on your site URL.

### GitHub Pages (front end only)

The `Deploy to GitHub Pages` workflow builds the client with `VITE_BASE=/noviq/`. GitHub Pages cannot run the server, so API features need a hosted backend and a `VITE_API_URL` pointing at it.

## Troubleshooting

| Problem | Fix |
|---|---|
| `EADDRINUSE ... :5000` | Another copy of the server is running. Stop it, or change `PORT`. |
| `Wrong username or password in MONGODB_URI` | Check the password in the connection string. |
| `Couldn't reach the server` | In Atlas, allow your IP (or `0.0.0.0/0` for Netlify) under Network Access. |
| Netlify build fails on secrets scanning | Add the non-secret keys to `SECRETS_SCAN_OMIT_KEYS`. A flagged `MONGODB_URI` or `RAZORPAY_KEY_SECRET` means a real value is in a committed file. Remove it and rotate the credential. |
| Function crashes with `"path" argument ... undefined` | Something uses `import.meta.url` at load time. `config.js` already guards against this. |
| `/api` returns the site's home page | The `/api/*` redirect in `netlify.toml` is not applied. Check the deploy log. |

## Security notes

- Keep `.env` out of git; commit only `.env.example` with placeholder values.
- If a secret was ever pasted into a chat, a commit or a screenshot, rotate it.
- The Razorpay key ID is public by design. The key secret must stay on the server.
- Use Razorpay test keys (`rzp_test_...`) until you are ready to take real payments.
