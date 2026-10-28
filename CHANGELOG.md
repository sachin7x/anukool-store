# Changelog — ANUKOOL (anukool-store)

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## [Unreleased]

## [1.0.0] — 2026-10-28 — Production Launch Readiness

### Added
- Spree-style admin dashboard enhancements:
  - **Orders by Status breakdown** — 7 status chips (Awaiting Payment, Paid, Processing, Shipped, Completed, Cancelled, Refunded) with color-coded indicators
  - **Revenue Trend SVG line chart** — 30-day rolling revenue chart from captured payments, no new dependencies
- `CHANGELOG.md` — structured change history following Keep a Changelog convention
- `ARCHITECTURE_AUDIT.md` — comprehensive architecture audit with 6-phase review

### Changed
- `AGENTS.md` — version history updated to 1.1
- `README.md` — test count updated to 36/36, cloud stack deployment section added
- `WORKLOG.md` — current status and session log updated

### Fixed
- Backend admin login flow verified end-to-end (CSRF → login → session → /api/auth/me)
- AdminSection.jsx — removed hardcoded `admin123` password, added `generateTempPassword()` for local preview mode
- `server/src/middleware/security.js` — `safeProduct()` now exposes `gtin13`, `sku`, `dimensions`, `skill_rating`, `images`
- `server/src/lib/seed-products.js` — seeds 22 products with full GTIN-13, SKU, dimensions, skill_rating, images metadata

### Security
- CSRF protection with `crypto.timingSafeEqual` comparison
- Rate limiting (300 req/15min global, 10 req/15min auth)
- Parameterized queries via pg Pool with `$1` placeholders
- `express-session` + `connect-pg-simple` PostgreSQL-backed session store
- `HttpOnly`, `Secure`, `SameSite=Lax` cookie flags
- Razorpay HMAC-SHA256 signature verification on payment verification

---

## [0.1.0] — 2026-10-24 — Agent Orchestration Protocol

### Added
- `AGENTS.md` — multi-agent coordination protocol
- `CLAUDE.md` — Claude-specific workflow instructions
- `WORKLOG.md` — live work tracking
- `MIGRATION_PLAN.md` — migration planning framework

---