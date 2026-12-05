# NOVIQ headphones site

A full-stack MERN store for NOVIQ headphones: a scroll-animated storefront with a cart, online payments and free listening-session bookings.

**Demo (front end):** https://nishanth-builds.github.io/noviq/

The demo on GitHub Pages shows the front end only. Cart, orders and bookings need the backend, which runs on the Netlify version (see the `feature/live-site` branch).

## Tech stack

This project is built on the **MERN stack**:

- **M**ongoDB: database for products, orders and bookings
- **E**xpress.js: backend API
- **R**eact: front end
- **N**ode.js: server runtime

Payments run through Razorpay.

## Features

- Animated product pages with a scroll story
- Sound page with a lineup of six headphone colours that light up one by one
- Product catalogue served from MongoDB
- Cart and order placement
- Razorpay payments, either full payment or a per-headphone booking amount
- Free 30-minute listening sessions with date and time-slot booking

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

Set these in `server/.env`. Never commit `.env`.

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

## Security notes

- Keep `.env` out of git. Commit only `.env.example`.
- The Razorpay key secret must stay on the server.
- Use Razorpay test keys (`rzp_test_...`) until you are ready to take real payments.
