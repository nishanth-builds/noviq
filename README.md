# NOVIQ headphones site

    noviq/
      client/   React + GSAP front end
      server/   Express + MongoDB API

## Run (two terminals)

Terminal 1 - server
    cd server
    npm install
    copy .env.example .env      (Mac/Linux: cp .env.example .env)   then set MONGODB_URI in .env
    npm run dev

Terminal 2 - client
    cd client
    npm install
    npm run dev                 -> open http://localhost:5173

The client forwards /api requests to the server on port 5000 (see client/vite.config.js).
For production: `npm run build` in client; the server serves client/dist.
