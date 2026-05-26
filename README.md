# DeskFlow

A support ticket triage board built with the MERN stack.

```
backend/   — Express + Mongoose API (deploy to Render)
frontend/  — React + Vite board UI (deploy to Vercel)
```

## Quick start

```bash
# Terminal 1 — backend
cd backend && cp .env.example .env   # fill in MONGODB_URI
npm install && npm start

# Terminal 2 — frontend
cd frontend && cp .env.example .env  # set VITE_API_URL=http://localhost:5001
npm install && npm run dev
```

Open `http://localhost:5173`.

## Features

- 4-column kanban board: Open → In Progress → Resolved → Closed
- Strict one-step status transitions enforced server-side
- SLA breach detection per priority (urgent 1h / high 4h / medium 24h / low 72h)
- Resolved ticket age is frozen at resolution time
- Filters: priority + SLA-breached-only (combinable)
- Stats strip: live counts per status + breached-open count
- 30-second auto-refresh with non-blocking mutation indicator
- Inline field-level form validation, toast error notifications

## Deployment

See `backend/README.md` (Render) and `frontend/README.md` (Vercel).
