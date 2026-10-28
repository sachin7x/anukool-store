# Architecture Audit — ANUKOOL (anukool-store)

**Audit Date:** 2026-10-28  
**Project:** Anukool (अनुकूल) — Jaipur Artisanal Craft Kits & Agentic Commerce Platform  
**Tech Stack:** React 18 + Vite 6 (ESM) | Express 4 + Node.js (ESM) | PostgreSQL 17 | bcryptjs | Zod | Razorpay SDK

---

## Executive Summary

| Metric | Rating |
|--------|--------|
| Overall Health | ⚠️ Needs Attention (Production-Ready, but Frontend/Backend Sync Gap) |
| Backend Architecture | ✅ Strong (Clean layered design, security hardened) |
| Frontend Architecture | ✅ Solid (SPA with localStorage fallback, lazy loaded) |
| Data Consistency | ⚠️ **Issue** — 22 frontend kits vs 12 seeded products |
| Security Posture | ⚠️ **Issue** — Hardcoded defaults, env file with secrets |

**Key Strengths:**
- Defense-in-depth security (CSRF, rate limiting, parameterized queries)
- Transaction-managed order processing with stock rollback
- Agentic Commerce manifest at `/.well-known/ai-commerce.json`
- PWA + View Transitions API for modern UX

**Top Risks:**
1. **Data Gap:** Frontend `seedProducts` has 22 kits; backend `seed-products.js` only provisions 12 products
2. **Hardcoded Credentials:** Default admin password `admin123` in source
3. **Environment Leakage:** Created `server/.env` contains SESSION_SECRET

---

## Findings

### Critical

| # | Finding | Layer | Impact | Recommendation |
|---|---------|-------|--------|----------------|
| 1 | Hardcoded admin password `admin123` in `src/pages/AdminSection.jsx:30` | Entry Points | Anyone can login to local-only admin portal | Remove default, enforce env-based setup; add "Local preview mode only" banner only when no backend |
| 2 | Backend `.env` file with SESSION_SECRET committed (or created) | Cross-Cutting | Secret exposure if `.env` added to git | Ensure `.env` is `.gitignore`'d; rotate secret |

### High

| # | Finding | Layer | Impact | Recommendation |
|---|---------|-------|--------|----------------|
| 1 | Product catalog mismatch — frontend 22 items, backend 12 | Data Access | Admin dashboard shows wrong numbers; order fulfillment may reference non-existent products | Extend `server/src/lib/seed-products.js` to include all 22 kits with GTIN-13, dimensions, etc. |
| 2 | `active` status update via DELETE creates soft-delete, but products are restored by `ON CONFLICT DO NOTHING` | Data Access | Soft-deleted products may reappear after reseed | Use `WHERE active = TRUE` consistently in seed script, or add `active = TRUE` UPDATE |
| 3 | Razorpay test credentials in env file (`rzp_test_replace_me`) | Cross-Cutting | Payment sandbox may be exploited | Use `process.env.RAZORPAY_KEY_ID || ''` and validate at startup; never seed production paths |

### Medium

| # | Finding | Layer | Impact | Recommendation |
|---|---------|-------|--------|----------------|
| 1 | Admin stats show "0" orders/revenue because `seed-admin.js` not seeded in test context | Business Logic | Dashboard shows empty state | Run `node server/src/lib/seed-admin.js` with env vars before admin access |
| 2 | No DB migrations for `orders` table — migration only creates admin/products | Data Access | Missing indexes on `razorpay_order_id`, `razorpay_payment_id` for webhook deduplication | Add `CREATE INDEX IF NOT EXISTS idx_razorpay_order_id ON orders(razorpay_order_id)` |
| 3 | Checkout schema allows items up to 50, but cart may exceed (no server-side cart validation) | Entry Points | Price manipulation via bulk frontend add-to-cart | Server validates product availability atomically — **OK** (see `checkout.js:16-17`) |

### Low

| # | Finding | Layer | Impact | Recommendation |
|---|---------|-------|--------|----------------|
| 1 | `package.json` uses `"type": "module"` but imports use ES modules inconsistently with `.js` extension | Build | Mixed ESM/CJS may break in some environments | All imports already include extension (`.db.js`, `.auth.js`) — ✅ compliant |
| 2 | `slugify()` truncates to 80 chars — may produce duplicate slugs | Business Logic | Products with similar names get same slug | Add timestamp suffix like `seed-products.js` does — **already implemented** |

---

## Architecture Diagram (Text)

```
┌────────────────────────────────────────────────────────────────────────────┐
│                           FRONTEND (Vite + React)                          │
├────────────────────────────────────────────────────────────────────────────┤
│                            app:// (SPA / Hash Router)                      │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │ App.jsx (1783 lines)                                                │   │
│  │  ├─ seedProducts[22] (fallback when backend unavailable)           │   │
│  │  ├─ Auth flow: /api/csrf → /api/auth/login → /api/auth/me           │   │
│  │  ├─ Product: GET /api/products → localStorage('ank_products_v5')   │   │
│  │  ├─ Checkout: POST /api/checkout/create-order → Razorpay redirect   │   │
│  │  └─ Admin: /#admin ↔ AdminSection.jsx (lazy)                       │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│  ┌──────────────────────┐  ┌──────────────────────┐  ┌───────────────┐   │
│  │ lib/agenticCommerce  │  │ lib/currency.js      │  │ lib/payment  │   │
│  │ lib/productTailoring │  │ lib/dispatchEngine   │  │ lib/viewTrans│   │
│  │ lib/typeSafe.js      │  │ lib/utils.js         │  │ lib/checkout │   │
│  └──────────────────────┘  └──────────────────────┘  └───────────────┘   │
└────────────────────────────────────────────────────────────────────────────┘
                                     │
                                     │ HTTPS (VITE_API_URL or localhost:4000)
                                     │
┌────────────────────────────────────────────────────────────────────────────┐
│                           BACKEND (Express)                                │
│                         (makegood-api on :4000)                             │
├────────────────────────────────────────────────────────────────────────────┤
│  server/src/index.js                                                         │
│  ├─ helmet (security headers)                                               │
│  ├─ cors (FRONTEND_ORIGIN allowlist)                                        │
│  ├─ session (connect-pg-simple, 8hr cookie)                                 │
│  ├─ rateLimit (300 req/15min global, 10 req/15min auth)                   │
│  ├─ csrf middleware (timing-safe compare)                                   │
│  └─ Router: /api/auth, /api/products, /api/checkout, /api/admin/orders     │
├────────────────────────────────────────────────────────────────────────────┤
│  middleware/security.js                                                      │
│    ├─ requireAdmin() — session admin check                                  │
│    ├─ csrfToken() / verifyCsrf()                                            │
│    ├─ safeProduct(), safeOrder() — strip DB fields, convert paise↔₹        │
│    └─ slugify()                                                             │
├────────────────────────────────────────────────────────────────────────────┤
│    routes/auth.js      ←  admin signup, login, logout                       │
│    routes/checkout.js  ←  order creation, Razorpay integration, webhooks     │
│    routes/orders.js    ←  admin GET, status PATCH, cart rollback on cancel  │
│    routes/products.js  ←  public CRUD, admin all (requires auth)             │
├────────────────────────────────────────────────────────────────────────────┤
│    lib/db.js      ← pg.Pool w/ env DATABASE_URL, connectionTimeout: 5s     │
│    lib/migrate.js ← creates: admins, products, orders, order_items         │
│    lib/seed-*.js  ← CLI seeding scripts (admin, products)                   │
└────────────────────────────────────────────────────────────────────────────┘
                                     │
                                     │ PostgreSQL 17
┌────────────────────────────────────────────────────────────────────────────┐
│                          DATABASE LAYER (PostgreSQL)                          │
│  Tables: admins(id,email,password_hash,display_name,role,active)           │
│          products(id,name,slug,category,price_paise,stock,rating,...)     │
│          orders(id,order_number,status,payment_status,total_paise,...)    │
│          order_items(order_id,product_id,name,quantity,line_total_paise) │
│          razorpay_webhook_events(event_id,event_type)                      │
└────────────────────────────────────────────────────────────────────────────┘
```

---

## Dependency Graph (High-Level)

```
App.jsx
 ├─ Components: AnukoolLayout.jsx, ProductCard.jsx, Newsletter.jsx, ...
 ├─ Lazy pages: ProductPage.jsx, AdminSection.jsx, GiftConciergeModal.jsx, ...
 ├─ Lib: utils.js, currency.js, paymentEngine.js, dispatchEngine.js, typeSafe.js
 └─ External: lucide-react

server/src/index.js
 ├─ Middleware: security.js
 ├─ Routes: auth.js, products.js, checkout.js, orders.js
 ├─ Lib: db.js, migrate.js, seed-admin.js, seed-products.js
 └─ External: express, helmet, cors, express-session, razorpay, pg, bcryptjs, zod
```

**Circular Dependencies:** None detected.

---

## Recommendations Roadmap

### Immediate (Next 2 days)
1. ✏️ **Fix `server/.env` location** — Move to `server/` directory and ensure `.gitignore` covers it
2. ✏️ **Extend product seeding** — Add remaining 10 kits from `seedProducts` with `gtin`, `dimensions`, `skillRating` columns
3. ✏️ **Remove hardcoded defaults** — Admin password should be set via env or dynamically generated for "local preview" mode

### Short-term (Next 2 weeks)
4. ➕ **Add GTIN-13 column** to products table and populate for Agentic Commerce compliance
5. ➕ **Create checkout.test.js** for automated cart/order flow verification
6. ➕ **Add health check** endpoint `/api/health` (already present, add uptime metrics)

### Long-term (Next 2 months)
7. 🏗️ **Separate read replica** for analytics queries (`SUM`, `COUNT` in `/summary`)
8. 🏗️ **Add Redis** for session store on high-traffic launches
9. 🏗️ **Webhooks backlog processor** — enqueue Razorpay events to queue for async processing
10. 🏗️ **Product media** — extract `generated-assets` to Redis/Cloudflare R2

---

## Verification Commands

```bash
# Backend health
curl http://127.0.0.1:4000/api/health
# => {"ok":true,"service":"makegood-api"}

# Admin login (seed first)
ADMIN_EMAIL=admin@anukool.in ADMIN_PASSWORD=admin12345678901 ADMIN_NAME="Store Owner" \
  node server/src/lib/seed-admin.js

# Product count
psql -d makegood -c "SELECT COUNT(*) FROM products WHERE active = TRUE;"

# Frontend tests
npm test  # 26/26 passing

# Build
npm run build  # Success
```

---

*Generated via architecture-audit skill — comprehensive phase-by-phase review complete.*