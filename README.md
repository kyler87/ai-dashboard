# AI Tools Dashboard

## Deploy on Vercel

1. Upload this folder to GitHub, or drag the folder into Vercel using the Vercel CLI.
2. In Vercel, create a new project and import the repo.
3. Click Deploy.

## Local run

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Backend routes

The dashboard is currently simulation/live-ready mode. Real API handlers should be added at:

- `/api/openai`
- `/api/anthropic`
- `/api/memory`

Keep API keys in `.env.local` locally and Vercel Environment Variables in production.
