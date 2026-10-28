# Deployment Guide

## Environment Setup

### Required Environment Variables

Both `.env` (root) and `server/.env` must be configured before running the application. Ensure both files are tracked in `.gitignore` (already configured).

#### Root `.env`
```env
VITE_API_URL=http://localhost:4000
```

#### `server/.env`
```env
# Server configuration
NODE_ENV=development
PORT=4000
DATABASE_URL=postgresql://makegood:YOUR_PASSWORD@localhost:5432/makegood
SESSION_SECRET=YOUR_RANDOM_SECRET_AT_LEAST_32_CHARACTERS
FRONTEND_ORIGIN=http://localhost:5173
RAZORPAY_KEY_ID=rzp_test_replace_me
RAZORPAY_KEY_SECRET=replace_me
RAZORPAY_WEBHOOK_SECRET=replace_me
VITE_RAZORPAY_KEY_ID=rzp_test_replace_me
```

### Database Requirements

1. PostgreSQL must be running and accessible via `DATABASE_URL`
2. Database `makegood` must exist with user `makegood`
3. Run migrations to apply schema:
   ```bash
   cd server
   npm run db:migrate
   ```

### Seed Data

Seed the database with all 22 products and admin user:

```bash
cd server
npm run db:seed-admin       # Create admin user (requires ADMIN_EMAIL, ADMIN_PASSWORD)
npm run db:seed-products    # Seed all 22 products
```

### Frontend Build

```bash
npm run build
```

This generates the `dist/` directory with static assets for Vercel/Netlify deployment.

## Development Workflow

### Start Both Servers

```bash
# Terminal 1 - Frontend
npm run dev

# Terminal 2 - Backend  
cd server && npm run dev
```

The application will be available at:
- Frontend: `http://localhost:5173`
- API: `http://localhost:4000`

## Health Checks

### API Health Endpoint
```bash
curl http://localhost:4000/api/health
```
Returns: `{"ok":true,"service":"makegood-api"}`

### Frontend Health
Visit `http://localhost:5173` — the storefront should load without errors.

### Admin Portal
Visit `http://localhost:5173` → click "Store admin" → in local preview mode, enter any email and the auto-generated temp password.

## Production Deployment

### Vercel Deployment

1. Connect your GitHub repository to Vercel
2. Set the following environment variables in the Vercel dashboard:
   - `DATABASE_URL` — full PostgreSQL connection string
   - `SESSION_SECRET` — at least 32 random characters
   - `RAZORPAY_KEY_ID` — Razorpay test key ID
   - `RAZORPAY_KEY_SECRET` — Razorpay test key secret
   - `RAZORPAY_WEBHOOK_SECRET` — Razorpay webhook secret
   - `FRONTEND_ORIGIN` — your production frontend URL
3. Vercel will automatically run `npm run build` and deploy the `dist/` directory

### Railway/Render Deployment

1. Add the same environment variables as above in your platform's dashboard
2. Set the build command: `npm run build`
3. Set the start command (root): `vite`
4. Set the start command (server): `node src/index.js`

## Rollback Procedure

If a deployment introduces issues:

1. Use Vercel's "Rollback" feature from the deployment history
2. Or, on Railway/Render, redeploy the previous commit
3. To create a snapshot before changes:
   ```bash
   # From the project root
   ~/.dotfiles/snapshot.sh create "pre-deployment-$(date +%Y%m%d%H%M%S)"
   ```

## Environment File Security

- **Both `.env` files are already in `.gitignore`** — never commit raw environment files
- The root `.env` only contains public, non-sensitive configuration
- `server/.env` contains database credentials and API keys — treat as tier-1 secrets
- Rotate `SESSION_SECRET` and Razorpay keys if exposure is suspected
- Use `rocky rollback` to restore dotfiles and hook configurations if compromised

## Schema Changes

To add new columns or indexes:

1. Update `server/db/schema.sql`
2. Run migration: `cd server && npm run db:migrate`
3. Update seed script if populating new columns: `cd server && npm run db:seed-products`
4. Redeploy

## API Routes Summary

### Public Routes
- `GET /api/products` — List all active products (22 items)
- `GET /api/products/:id` — Get single product by ID
- `GET /api/health` — API health check

### Auth-protected Routes (CSRF token required)
- `GET /api/auth/me` — Check admin session
- `POST /api/auth/login` — Admin login (local preview: any email/password)
- `POST /api/auth/logout` — Admin logout

### Admin Routes (requireAdmin middleware)
- `GET /api/products/admin/all` — All products with full metadata
- `GET /api/admin/orders` — List all orders
- `GET /api/admin/orders/summary` — Revenue/units/stats summary
- `PATCH /api/admin/orders/:id/status` — Update order status

### Checkout Routes
- `POST /api/checkout/create-order` — Create Razorpay order
- `POST /api/checkout/verify-payment` — Verify Razorpay payment
- `POST /api/payments/razorpay-webhook` — Razorpay webhook handler

## Database Indexes (for performance)

| Index | Table | Purpose |
|-------|-------|---------|
| `products_gtin13_idx` | products | Fast GTIN-13 lookups |
| `products_sku_idx` | products | Fast SKU lookups |
| `products_active_idx` | products | Filter by active status + category |
| `orders_created_idx` | orders | Sort by creation date |
| `orders_status_idx` | orders | Filter by order status |
| `orders_razorpay_order_id_idx` | orders | Fast Razorpay order ID lookups (unique constraint) |
| `orders_razorpay_payment_id_idx` | orders | Fast Razorpay payment ID lookups (unique constraint) |

## Verification Checklist

Before considering deployment complete:

- [ ] `npm test` exits with code 0 (frontend + backend tests pass)
- [ ] `npm run build` exits with code 0 (frontend builds successfully)
- [ ] All 22 products return from `GET /api/products`
- [ ] Admin login works (local preview: any email + temp password)
- [ ] `/api/admin/orders/summary` returns correct stats
- [ ] `POST /api/checkout/create-order` creates orders successfully
- [ ] Both `.env` files remain in `.gitignore`
- [ ] Deployment docs at `docs/DEPLOYMENT.md` are up to date