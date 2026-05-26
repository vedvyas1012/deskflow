# DeskFlow — Frontend

React + Vite kanban-style triage board.

## Local setup

```bash
cp .env.example .env
# set VITE_API_URL=http://localhost:5001
npm install
npm run dev
```

Opens at `http://localhost:5173`.

## Environment variables

| Variable | Description |
|---|---|
| `VITE_API_URL` | Backend base URL (no trailing slash) |

## Deploy on Vercel

- Framework preset: **Vite**
- Build command: `npm run build`
- Output directory: `dist`
- Add env var `VITE_API_URL` pointing to your Render backend URL.
