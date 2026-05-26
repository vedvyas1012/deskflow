# DeskFlow — Backend

Express + Mongoose REST API for the DeskFlow support ticket triage system.

## Local setup

```bash
cp .env.example .env
# fill in MONGODB_URI
npm install
npm start        # or: npm run dev  (requires nodemon)
```

Server starts on `PORT` (default 5001). Health check: `GET /health`.

## Environment variables

| Variable | Description |
|---|---|
| `MONGODB_URI` | MongoDB connection string |
| `PORT` | Port to listen on (Render injects 10000) |
| `CORS_ORIGIN` | Allowed frontend origin (e.g. `https://your-app.vercel.app`) |

## API

| Method | Path | Description |
|---|---|---|
| GET | `/health` | Health check |
| POST | `/tickets` | Create ticket |
| GET | `/tickets` | List tickets (`?status=`, `?priority=`, `?breached=true`) |
| PATCH | `/tickets/:id` | Update status / fields |
| DELETE | `/tickets/:id` | Delete ticket |
| GET | `/tickets/stats` | Aggregate counts |

## Deploy on Render

- Build: `npm install`
- Start: `node src/server.js`
- Set `MONGODB_URI`, `CORS_ORIGIN` env vars in Render dashboard.
