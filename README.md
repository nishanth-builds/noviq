<div align="center">

# NOVIQ

**Hear every single beat.**
A scroll-driven headphone store with a cart, Razorpay payments and free listening-session bookings.

[Live site](https://noviq-headphones.netlify.app) · [Quick start](#quick-start) · [Deploy](#deploy-to-netlify-site-and-api) · [Troubleshooting](#troubleshooting)

</div>

---

## Contents

- [Highlights](#highlights)
- [The collection](#the-collection)
- [Tech stack](#tech-stack)
- [Quick start](#quick-start)
- [Project structure](#project-structure)
- [Environment variables](#environment-variables)
- [API reference](#api-reference)
- [Customising the site](#customising-the-site)
- [Deploy to Netlify](#deploy-to-netlify-site-and-api)
- [Troubleshooting](#troubleshooting)
- [Security notes](#security-notes)

## Highlights

- **Scroll story built with React and GSAP.** The hero headphone grows into the *Sound* page, where a five-headphone lineup fans out under a neon arc. A spotlight moves through the lineup and the whole stage takes on the colour of the lit headphone. The hero then glides down into the shop and lands on its product card.
- **Interactive details.** Click the dots under the lineup to spotlight a colourway, with gentle mouse parallax and tilt. Animation is switched off or simplified for visitors who prefer reduced motion.
- **Shop and cart.** The catalogue is served from MongoDB and kept in sync with `server/data/products.js`. Orders can be placed with or without online payment.
- **Razorpay payments.** Pay in full, or pay a per-headphone booking amount (`PAY_MODE`). Without Razorpay keys, orders are still recorded (pay on delivery or at the studio).
- **Free 30-minute listening sessions.** Visitors pick a date and time slot.
- **Clean JSON errors** from the API, shown in the UI.
- **Two ways to run.** Locally as two processes, or on Netlify as a static site plus one serverless function.

## The collection

| Model | Look | Glow | Price (INR) |
|---|---|---|---|
| NOVIQ Onyx | Matte black, brushed metal | none | 7,999 |
| NOVIQ Ivory | Cream shell | Ice cyan | 8,499 |
| NOVIQ Cobalt | Deep blue | Electric blue | 8,499 |
| NOVIQ Ember *(hero)* | Black shell | Red neon | 8,499 |
| NOVIQ Frost | Brushed silver | Cool cyan | 8,499 |
| NOVIQ Merlot | Wine red | Cyan | 8,499 |

All models share 40 hr battery life, active noise cancelling and surround sound. Prices are placeholders; change them in `server/data/products.js`.

## Tech stack

| Layer | Tools |
|---|---|
| Client | React 18, Vite, GSAP (ScrollTrigger) |
| Server | Node.js 18+, Express, Mongoose, cors, dotenv |
| Database | MongoDB (Atlas or local) |
| Payments | Razorpay |
| Hosting | Netlify (site and API function), GitHub Pages (static front end only) |

## Quick start

You need **Node.js 18 or newer** and a **MongoDB connection string** (a free Atlas cluster works).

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

The client forwards `/api` requests to the server on port 5000 (see `client/vite.config.js`). On startup the server connects to MongoDB and syncs the products from `server/data/products.js`, so you rarely need to seed by hand. `npm run seed` in `server/` does the same on demand.

### Production build on your own server

```bash
cd client && npm run build
cd ../server && npm start   # serves client/dist and the API together
```

## Project structure

```
noviq/
  client/                      React + GSAP front end
    public/img/                headphone cut-outs (transparent .webp)
    src/
      components/
        ScrollStory/           hero, Sound page lineup, backdrop, shop layer
        ProductCard/  Specs/  Features/  Cart/  TestDrive/  ...
      data/                    products.js (fallback list), lineup.js (Sound page)
      hooks/  styles/  utils/
    vite.config.js             dev proxy: /api -> http://localhost:5000
  server/                      Express + MongoDB API
    app.js                     Express app and routes (no listen)
    index.js                   local / own-server startup, also serves client/dist
    config.js                  reads environment variables
    db.js                      MongoDB connection (retrying locally, reconnecting on Netlify)
    models/ routes/ services/ utils/ data/
    netlify/functions/api.mjs  wraps app.js as a Netlify Function
    seed.js                    loads the products
  netlify.toml                 build settings and /api redirect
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

Only variables starting with `VITE_` are visible to the client build, and they end up in public JavaScript. Keep secrets out of them.

## API reference

All routes are under `/api`.

| Method | Route | Purpose |
|---|---|---|
| GET | `/health` | Server and database status |
| GET | `/config` | Public settings (payment mode, booking amount, refund window, time slots) |
| GET | `/products` | Product catalogue |
| POST | `/orders` | Place an order |
| POST | `/payments/order` | Create a Razorpay order |
| POST | `/payments/verify` | Verify a Razorpay payment |
| POST | `/testdrives` | Book a free listening session |

Errors come back as JSON, so the UI can show a clear message.

## Customising the site

**Change prices, names or colours.** Edit `server/data/products.js`, then restart the server. Stale products left in the database are ignored.

**Add or swap a headphone image.**
1. Use a PNG with a transparent background. All images should share the same pose and framing so they line up.
2. Save it as `client/public/img/<slug>.webp`.
3. Add the product to `server/data/products.js` and the fallback list in `client/src/data/products.js`.

**Change the Sound page lineup.** Edit `client/src/data/lineup.js`. Each entry has a name, a short note and a `glow` colour that tints the whole stage while that headphone is lit. The `CENTER` index is the hero that flies into the shop.

**Tune the scroll.** In `ScrollStory.jsx`, `end: "+=300%"` sets how long the scroll story lasts, and the timeline positions control when each step happens. The spotlight interval is in `HeadphoneRide.jsx`.

## Deploy to Netlify (site and API)

`netlify.toml` builds the client, packages `server/netlify/functions/api.mjs` as a function, and redirects `/api/*` to it.

1. Import the repo in Netlify and leave Base directory, Build command and Publish directory empty, so `netlify.toml` is used.
2. Add the environment variables above. Tick **Contains secret values** for `MONGODB_URI` and `RAZORPAY_KEY_SECRET`.
3. Add `SECRETS_SCAN_OMIT_KEYS` with the non-secret keys (`PAY_MODE,TOKEN_AMOUNT,REFUND_DAYS,RAZORPAY_KEY_ID`) so Netlify's scanner does not flag ordinary values such as `1000` or `full`.
4. In MongoDB Atlas, open Network Access and allow `0.0.0.0/0`, because Netlify uses changing IP addresses.
5. Do not set `VITE_BASE`. The site is served from `/`.
6. Seed once from your own machine with the same `MONGODB_URI`: run `npm start` in `server/`, wait for `products synced`, then stop it.
7. Check `/api/health` on your site URL. It should show `"db":"connected"`. Then check `/api/products`, which should list all six headphones.

**Deploying as a new site?** A new Netlify site starts with no settings. Repeat steps 2 to 6 before testing, and hard-refresh the browser (Ctrl+Shift+R) so it does not show cached images.

**Deploying from a branch?** In Netlify, open Site configuration, then Build & deploy, then Continuous deployment, and set the Production branch. Push your changes to that branch.

### GitHub Pages (front end only)

The `Deploy to GitHub Pages` workflow builds the client with `VITE_BASE=/noviq/`. GitHub Pages cannot run the server, so API features need a hosted backend and a `VITE_API_URL` pointing at it.

## Troubleshooting

| Problem | Fix |
|---|---|
| `EADDRINUSE ... :5000` | Another copy of the server is running. Stop it, or change `PORT`. |
| `Wrong username or password in MONGODB_URI` | Check the password in the connection string. |
| `Couldn't reach the server` | In Atlas, allow your IP (or `0.0.0.0/0` for Netlify) under Network Access. |
| "We can't take bookings right now" | The API could not reach MongoDB. Open `/api/health`. If it says `disconnected`, check that the Atlas cluster is not paused, that Network Access allows `0.0.0.0/0`, and that `MONGODB_URI` is correct in Netlify. Netlify function logs show a `[mongo] connect failed:` line with the reason. |
| Headphones show as broken images | The `.webp` files are missing from `client/public/img/`, or the browser cached old ones. Hard-refresh. |
| Shop shows old colours or missing products | Restart the server so products re-sync, then refresh. |
| Headphones have a white box around them | The image is not transparent. Re-export it as a cut-out with an alpha channel. |
| Netlify build fails on secrets scanning | Add the non-secret keys to `SECRETS_SCAN_OMIT_KEYS`. A flagged `MONGODB_URI` or `RAZORPAY_KEY_SECRET` means a real value is in a committed file. Remove it and rotate the credential. |
| Function crashes with `"path" argument ... undefined` | Something uses `import.meta.url` at load time. `config.js` already guards against this. |
| `/api` returns the site's home page | The `/api/*` redirect in `netlify.toml` is not applied. Check the deploy log. |

## Security notes

- Keep `.env` out of git; commit only `.env.example` with placeholder values.
- If a secret was ever pasted into a chat, a commit or a screenshot, rotate it.
- The Razorpay key ID is public by design. The key secret must stay on the server.
- Use Razorpay test keys (`rzp_test_...`) until you are ready to take real payments.
