# NOVIQ: wireless headphones store

A single-page store for the NOVIQ headphone range: a scroll-driven product story, a shop with a cart, delivery address and cash on delivery, optional online payment with Razorpay, and a listening-session (test drive) booking form.

Live demo: https://noviq-headphones.netlify.app

## Features

- Scroll-driven hero: logo, stats page and a headphone that glides into the product lineup (GSAP + ScrollTrigger)
- Shop with four colourways, a slide-in cart and a fly-to-cart animation
- Checkout with name, phone and **delivery address** (street, city, state, pincode)
- **Cash on delivery** or **pay online** with Razorpay (UPI, cards, net banking)
- Delivery, warranty and returns strip, FAQ and a reviews section
- Listening-session booking, saved to MongoDB
- Works on phones: each product card has an Add to cart button

## Tech stack

| Part | Technology |
|---|---|
| Front end | React 18, Vite, GSAP |
| Back end | Node.js, Express |
| Database | MongoDB (Mongoose) |
| Payments | Razorpay (optional) |

## Project structure

```
noviq/
  client/   React + GSAP front end
  server/   Express API + MongoDB models
  .github/  GitHub Pages workflow (front-end showcase)
```

## Run it on your computer

You need Node.js 18 or newer and a MongoDB database (a free MongoDB Atlas cluster works).

**1. Server (terminal 1)**
```bash
cd server
npm install
cp .env.example .env      # Windows: copy .env.example .env
# open .env and fill in the values below
npm run seed              # first time only: loads the products
npm run dev               # API on http://localhost:5000
```

**2. Client (terminal 2)**
```bash
cd client
npm install
npm run dev               # open http://localhost:5173
```

The client forwards `/api` requests to the server on port 5000 (see `client/vite.config.js`).

Check the database at http://localhost:5000/api/health. It should show `"db":"connected"`.

## Environment variables

Copy `server/.env.example` to `server/.env`. **Never commit `.env`.** It is ignored by Git.

| Name | What it does |
|---|---|
| `MONGODB_URI` | MongoDB connection string, ending in the database name (`/noviq`) |
| `RAZORPAY_KEY_ID` | Razorpay key ID. Leave empty to turn online payment off |
| `RAZORPAY_KEY_SECRET` | Razorpay secret. Server only, never in the client |
| `PAY_MODE` | `full` (pay everything online) or `token` (booking amount) |
| `TOKEN_AMOUNT` | Booking amount per headphone, in rupees |
| `REFUND_DAYS` | Refund window shown in the cart |
| `CLIENT_ORIGIN` | Optional: lock the API to your site's address |

Use Razorpay **test** keys (`rzp_test_...`) until a payment works end to end.

## Deploying

| Goal | Option |
|---|---|
| Showcase only (no orders) | GitHub Pages. The workflow in `.github/workflows/pages.yml` builds the client. |
| Real orders | Run the server and the client together: Netlify (see the `feature/live-site` branch README), or a Node host such as Render. |

GitHub Pages cannot run the server, so orders and bookings need a host that can.

## Security notes

- Keep `.env` out of Git. Put the same values in your host's environment settings instead.
- If a secret was ever pushed or shared, change it right away. Deleting the file later does not remove it from Git history.
- The reviews in `client/src/data/content.js` are **sample text**. Replace them with real customer reviews before showing them publicly (the section is hidden in `App.jsx` until then).

## Scripts

| Where | Command | What it does |
|---|---|---|
| `server` | `npm run dev` | Start the API with auto-restart |
| `server` | `npm start` | Start the API |
| `server` | `npm run seed` | Load products into MongoDB |
| `client` | `npm run dev` | Start the dev site |
| `client` | `npm run build` | Build the site into `client/dist` |

## Contact

nishanthirtt@gmail.com
