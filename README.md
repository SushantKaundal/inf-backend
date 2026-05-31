# INF INDIA — Backend API

Node.js + Express + MongoDB API for the INF INDIA website and admin panel.

## Setup

```bash
cp .env.example .env
# Edit .env with MongoDB credentials and secrets
npm install
npm run dev
```

API: `http://localhost:5000/api/health`

## Production (AWS EC2)

See `../deploy/DEPLOY-EC2.md` in the full project, or use `.env.production.example` and `ecosystem.config.cjs` with PM2.

## Environment

| Variable | Description |
|----------|-------------|
| `PORT` | API port (default 5000) |
| `MONGO_URI` / `MONGO_URI_STANDARD` | MongoDB connection |
| `CLIENT_URL` | Comma-separated CORS origins |
| `JWT_SECRET` | Admin JWT signing key |
| `ADMIN_EMAIL` / `ADMIN_PASSWORD` | First-time seed admin |

Never commit `.env` — it is gitignored.
