# NOVIQ server

    npm install
    cp .env.example .env     # then fill in MONGODB_URI (and Razorpay keys if you use them)
    npm run dev              # API on http://localhost:5000
    npm run seed             # (optional) push data/products.js into MongoDB

Check the database: open http://localhost:5000/api/health  ->  { "db": "connected" }

Collections created automatically in MongoDB: products, orders, testdrives.

Products in MongoDB are synced from `data/products.js` every time the server starts (old/unknown products are removed).
