# ANUKOOL — Render.com Deployment Checklist

## Pre-deployment state (already done ✅)
- `render.yaml` blueprint on `main` — single web service (React build + Express API, same origin) + managed Postgres
- `server/src/prod-server.js` — production server serving static `dist/` + API
- Commerce engine complete: coupons, Stripe, Razorpay, Resend email, order lookup
- All tests pass: `npm test` → 38 frontend + 10 backend (`R = +1.000`)
- Build passes: `npm run build` → ~3s
- Code pushed to `github.com/sachin7x/anukool-store`

---

## Step 1 — Connect to Render Dashboard

Go to https://dashboard.render.com → **New → Blueprint** → import `sachin7x/anukool-store` → select `render.yaml`.

Render creates: web service `anukool-store` + Postgres `anukool-pg` (free tier — sleeps after 15 min idle; upgrade to Starter if you need always-on).

---

## Step 2 — Set Environment Variables

Render Dashboard → `anukool-store` → **Environment → Variables**. Blueprint `sync: false` vars must be filled in:

| Variable | Value | Required? |
|----------|-------|-----------|
| `SESSION_SECRET` | `openssl rand -base64 32` | **Yes** |
| `RAZORPAY_KEY_ID` | Razorpay **live** key (`rzp_live_...`) | **Yes** for payments |
| `RAZORPAY_KEY_SECRET` | Razorpay live secret | **Yes** for payments |
| `RAZORPAY_WEBHOOK_SECRET` | From Razorpay webhook setup (Step 6) | **Yes** for payments |
| `VITE_RAZORPAY_KEY_ID` | Same as `RAZORPAY_KEY_ID` (baked into frontend build) | **Yes** for payments |
| `ADMIN_EMAIL` | e.g. `admin@anukool.in` | **Yes** for admin login |
| `ADMIN_PASSWORD` | Strong password, **min 14 chars** | **Yes** for admin login |
| `FRONTEND_ORIGIN` | `https://anukool-store.onrender.com` (auto-set; update if custom domain) | Set |
| `NODE_ENV` | `production` (already in blueprint) | Set |
| `STRIPE_SECRET_KEY` | `sk_live_...` from Stripe dashboard | Optional — enables International Card tab |
| `STRIPE_WEBHOOK_SECRET` | `whsec_...` from Stripe webhook (Step 6) | Optional |
| `RESEND_API_KEY` | `re_...` from resend.com | Optional — enables order/dispatch emails |
| `EMAIL_FROM` | `Anukool <orders@your-verified-domain.com>` | Optional (needs verified Resend domain) |

`DATABASE_URL` is auto-injected by Render Postgres — do not set manually.

---

## Step 3 — Deploy

Click **Deploy**. Render will:
1. `npm install --include=dev` (root) → `npm run build` → `cd server && npm install --include=dev`
2. Start: `cd server && npm run db:migrate && node src/prod-server.js`
3. Migrations run at boot (`schema.sql` is idempotent — `CREATE TABLE IF NOT EXISTS` + `ALTER ... IF NOT EXISTS`), then API + static frontend serve on one origin.

Build takes ~3-5 minutes on free tier.

---

## Step 4 — First-boot seed (once only)

The database starts **empty**. After the service is live, open **Render Dashboard → anukool-store → Shell** and run:

```bash
cd server && npm run db:bootstrap
```

This runs migrations + seeds the admin user (`ADMIN_EMAIL`/`ADMIN_PASSWORD`) + upserts the 20-product catalog. **Run once** — `seed-products` overwrites stock on conflict, so do not re-run after real orders.

---

## Step 5 — Verify

- Health: `https://anukool-store.onrender.com/api/health` → `{"ok":true,...}`
- Migrations: `/api/health/migrations` → `{"migrations":"done"}`
- Storefront loads, add to cart, reach checkout
- Admin: `/#admin` → login with `ADMIN_EMAIL`/`ADMIN_PASSWORD`
- Place a **test order** with Razorpay test keys first if you want a dry run (swap keys back to live after)

---

## Step 6 — Payment webhooks

**Razorpay:** Dashboard → Settings → Webhooks → add `https://anukool-store.onrender.com/api/payments/razorpay-webhook`, events: `payment.captured`, `payment.failed`. Copy secret → `RAZORPAY_WEBHOOK_SECRET`.

**Stripe (optional):** Dashboard → Developers → Webhooks → add `https://anukool-store.onrender.com/api/payments/stripe-webhook`, events: `checkout.session.completed`, `checkout.session.async_payment_failed`. Copy signing secret → `STRIPE_WEBHOOK_SECRET`.

---

## Step 7 — Custom domain (optional)

Render Dashboard → Settings → Custom Domains → add e.g. `shop.anukool.in` → update DNS → set `FRONTEND_ORIGIN=https://shop.anukool.in` and rebuild (Vite bakes `VITE_*` at build time).

---

## Production Architecture Notes

- **Single origin**: frontend + API on same host — `sameSite=strict` session cookies work natively; no CORS issues, no `VITE_API_URL` needed.
- **Sessions in Postgres**: `user_sessions` table auto-created by `connect-pg-simple`.
- **Idempotent schema**: `migrate.js` re-runs safely on every boot.
- **Graceful degradation**: Stripe/email features hide/skip until their env vars are set — Razorpay alone is enough to take payments.
- **Free tier caveat**: Render free web service spins down after 15 min idle (cold start ~30-60s) and free Postgres expires after 30 days — plan upgrade before real launch traffic.

---

## If You Need to Re-deploy

Push to `main` — Render auto-deploys. Or Dashboard → Manual Deploy → Deploy latest commit.
