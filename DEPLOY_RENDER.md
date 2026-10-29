# ANUKOOL — Render.com Deployment Checklist

## Pre-deployment state (already done ✅)
- `render.yaml` blueprint committed to `main` (push `ce9e2a9`)
- `.env.production.example` committed
- `server/src/prod-server.js` — production server serving Express API + React static build on same origin
- `server/package.json` start script → `node src/prod-server.js`
- All tests pass: `npm test` → 36/36 passing (`R = +1.000`)
- Build passes: `npm run build` → 2.91s
- Code pushed to `github.com/sachin7x/anukool-store`

---

## Step 1 — Connect to Render Dashboard

**You are already logged into Render.** Go to:

https://dashboard.render.com

Click **New → Blueprint**. Import the repository `sachin7x/anukool-store`.

Paste or select `render.yaml` from the repo root.

---

## Step 2 — Set Environment Variables

In Render Dashboard → **Environment → Variables** for the `anukool-stor
e` service:

| Variable | Value |
|----------|-------|
| `DATABASE_URL` | Auto-injected by Render Postgres (do not set manually) |
| `SESSION_SECRET` | Run: `openssl rand -base64 32` (set this value) |
| `RAZORPAY_KEY_ID` | Your Razorpay live key (from Razorpay Dashboard) |
| `RAZORPAY_KEY_SECRET` | Your Razorpay live secret |
| `RAZORPAY_WEBHOOK_SECRET` | Your Razorpay webhook secret |
| `VITE_RAZORPAY_KEY_ID` | Same as `RAZORPAY_KEY_ID` |
| `FRONTEND_ORIGIN` | `https://anukool-store.onrender.com` |
| `NODE_ENV` | `production` (set at runtime in Dashboard after first deploy) |

---

## Step 3 — Deploy

Click **Deploy**. Render will:
1. Install frontend + backend dependencies
2. Run `npm run build` (Vite builds React to `dist/`)
3. Start the service: migrations run lazily at startup (DATABASE_URL is injected by Render), then `node src/prod-server.js` serves both frontend + API on same origin

Build takes ~2-3 minutes.

---

## Step 4 — Verify

Visit: `https://anukool-store.onrender.com/api/health`

Expected: `{"ok":true,"service":"makegood-api"}`

Then visit: `https://anukool-store.onrender.com/#admin`

Login: `admin@anukool.in` / `admin12345678901`

---

## Step 5 — GitHub Repo Settings (make private + add collaborator)

Since this terminal doesn't have a GitHub PAT, do these in GitHub web UI:

**Make repo private:**
- `github.com/sachin7x/anukool-store` → Settings → Danger Zone → "Change repository visibility" → Private

**Add collaborator `nnikunjm@gmail.com`:**
- Settings → Collaborators and teams → "Add people" → enter `nnikunjm@gmail.com` → role: Write (or Maintain)

Your friend accepts the email invite to gain access.

---

## Production Architecture Notes

- **Single origin**: Frontend + Express API both served from `anukool-store.onrender.com` — same-origin session cookies work natively (`sameSite: 'strict'`).
- **No Vite proxy needed**: In production, `/api` routes go directly to Express on the same host.
- **Postgres**: Render Postgres managed database (`anukool-pg`) auto-injects `DATABASE_URL`.
- **Sessions stored in DB**: `connect-pg-simple` uses `user_sessions` table created automatically on first start.
- **Razorpay**: Production keys required — test keys (`rzp_test_...`) will not work with live signatures.

---

## If You Need to Re-deploy

Push new commits to `main` — Render auto-deploys on every push.

Or trigger manual redeploy: Dashboard → Service → Manual Deploy → Deploy latest commit.
