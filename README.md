# NOVIQ headphones site

A full-stack MERN store for NOVIQ headphones: a scroll-animated storefront with a cart, online payments and free listening-session bookings.

**Live site:** https://noviq-headphones.netlify.app

## Tech stack

This project is built on the **MERN stack**:

- **M**ongoDB: database for products, orders and bookings
- **E**xpress.js: backend API
- **R**eact: front end
- **N**ode.js: server runtime

Payments run through Razorpay, and the site is hosted on Netlify.

## Features

- Animated product pages with a scroll story
- Sound page with a lineup of six headphone colours that light up one by one
- Product catalogue served from MongoDB, kept in sync with `server/data/products.js`
- Cart and order placement
- Razorpay payments, either full payment or a per-headphone booking amount (`PAY_MODE`)
- Free 30-minute listening sessions with date and time-slot booking
- Runs locally as two processes, or deploys to Netlify as a static site plus one serverless function

## Run locally

You need Node.js 18 or newer and a MongoDB connection string (a free Atlas cluster works).

Terminal 1: server

```bash
cd server
npm install
cp .env.example .env        # Windows: copy .env.example .env
# edit .env and set MONGODB_URI
npm run dev
```

Terminal 2: client

```bash
cd client
npm install
npm run dev                 # open http://localhost:5173
```

The client forwards `/api` requests to the server on port 5000. On startup the server connects to MongoDB and syncs the products from `server/data/products.js`.

## Environment variables

Set these in `server/.env` locally, and in Netlify's dashboard when deployed. Never commit `.env`.

| Variable | Purpose | Default |
|---|---|---|
| `MONGODB_URI` | MongoDB connection string | `mongodb://127.0.0.1:27017/noviq` |
| `RAZORPAY_KEY_ID` | Razorpay key ID (public) | empty: online payments off |
| `RAZORPAY_KEY_SECRET` | Razorpay secret, server only | empty: online payments off |
| `PAY_MODE` | `full` or `token` (booking amount only) | `full` |
| `TOKEN_AMOUNT` | Booking amount per headphone, in INR | `1000` |
| `REFUND_DAYS` | Refund window in days | `7` |
| `PORT` | Local server port | `5000` |

Without the Razorpay keys the API still records orders, as pay on delivery.

## Deploy to Netlify

1. Import the repo in Netlify and leave the build settings empty, so `netlify.toml` is used.
2. Set the Production branch under Site configuration, then Build & deploy.
3. Add the environment variables above. Mark `MONGODB_URI` and `RAZORPAY_KEY_SECRET` as secret.
4. Add `SECRETS_SCAN_OMIT_KEYS` with the value `PAY_MODE,TOKEN_AMOUNT,REFUND_DAYS,RAZORPAY_KEY_ID`.
5. In MongoDB Atlas, open Network Access and allow `0.0.0.0/0`.
6. Check `/api/health` on your site. It should show `"db":"connected"`.

## Troubleshooting

- **"We can't take bookings right now":** the API could not reach MongoDB. Open `/api/health`. Check that the Atlas cluster is not paused, that Network Access allows `0.0.0.0/0`, and that `MONGODB_URI` is correct in Netlify.
- **Broken or old images:** make sure the `.webp` files are in `client/public/img/`, then hard-refresh with Ctrl+Shift+R.
- **`EADDRINUSE ... :5000`:** another copy of the server is running. Stop it, or change `PORT`.
- **Netlify build fails on secrets scanning:** add the non-secret keys to `SECRETS_SCAN_OMIT_KEYS`.

## Security notes

- Keep `.env` out of git. Commit only `.env.example`.
- If a secret was ever pasted into a chat, a commit or a screenshot, rotate it.
- The Razorpay key secret must stay on the server.
- Use Razorpay test keys (`rzp_test_...`) until you are ready to take real payments.
