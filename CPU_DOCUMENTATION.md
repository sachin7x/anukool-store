# ANUKOOL CPU Onboarding Guide

> **Purpose**: Complete onboarding guide for CPU (Chief Project/Development Unit) to understand, take over, and continue the ANUKOOL project
> **Last Updated**: 2026-10-24 15:10 UTC
> **Project Status**: Migration in Progress (Option A: Next.js Full-Stack)

---

## Quick Start (5-Minute Overview)

### What is ANUKOOL?

**ANUKOOL (अनुकूल)** is an artisanal craft e-commerce platform for V K Enterprises, Jaipur. The brand sells DIY craft kits featuring authentic Rajasthani block-printing, traditional textiles, and festive gifting items.

**Key Features**:
- 22 signature craft kits (Diwali, pottery, textile, painting, etc.)
- Interactive Jaipur block-printing studio (HTML5 Canvas)
- AI-powered gift concierge (TypeSafe Jev)
- Multi-currency support (INR, USD, GBP, EUR, AED, CAD)
- Agentic commerce API for AI shopping agents

### Current State

| Aspect | Status |
|--------|--------|
| **Current Stack** | React 18.3 SPA + Vite (static) |
| **Migration Stack** | Next.js 15 + TypeScript + Prisma + PostgreSQL |
| **Database** | None currently (hardcoded products) |
| **Authentication** | None currently (mock admin) |
| **Payment** | None currently (token placeholder) |
| **Tests** | ✅ 19/19 passing ($R = +1.000$) |
| **Deployment** | Cloudflare Tunnel (static SPA) |
| **Migration Status** | Phase 0: Planning Complete, Phase 1 Starting |

### Your First 5 Commands

```bash
# 1. Read all coordination docs
cat AGENTS.md WORKLOG.md MIGRATION_PLAN.md

# 2. Check git status
git status && git log -5 --oneline

# 3. Verify current state
npm test && npm run build

# 4. Read architecture
cat docs/ARCHITECTURE.md

# 5. Start dev server
npm run dev
```

---

## Project Structure

```
/Users/sachin/Downloads/ANUKOOL/
├── AGENTS.md                 # Agent orchestration protocol (READ THIS FIRST)
├── WORKLOG.md                # Live progress tracking (READ THIS SECOND)
├── MIGRATION_PLAN.md         # Detailed migration plan (READ THIS THIRD)
├── CLAUDE.md                 # Claude-specific instructions
├── CPU_DOCUMENTATION.md      # This file - your onboarding guide
├── README.md                 # Project overview
├── TODO.md                   # Feature roadmap
├── ARCHITECTURE.md           # System architecture (in docs/)
├── package.json              # Dependencies
├── vite.config.js            # Vite configuration
├── netlify.toml              # Netlify deployment config
├── .env.example              # Environment variables template
│
├── src/                      # Source code (React SPA)
│   ├── App.jsx              # Main application
│   ├── main.jsx             # React entry point
│   ├── styles.css           # Global styles
│   ├── components/          # React components
│   ├── pages/               # Page components
│   └── lib/                 # Utilities and engines
│
├── public/                   # Static assets
│   ├── anukool-assets/      # 292 images and videos
│   ├── generated-assets/    # AI-generated product images
│   └── .well-known/         # Agentic commerce manifests
│
├── tests/                    # Test suite
│   ├── store_business_logic.test.js
│   └── agentic_commerce_feed.test.js
│
├── docs/                     # Documentation
│   ├── ARCHITECTURE.md
│   └── AGENTIC_COMMERCE_API.md
│
└── ANUKOOL_PLAN/            # Business planning docs
    ├── branding/
    ├── financial-model/
    ├── go-to-market/
    └── product-roadmap/
```

---

## Understanding the Migration

### Why Migrate?

The current React SPA has critical limitations:
1. **No Database** - 22 products hardcoded in code
2. **No Backend** - No real payment processing
3. **No Authentication** - No user accounts
4. **No Cross-Device Sync** - localStorage only
5. **No SEO** - SPA with no server-side rendering

### Migration Strategy

**Chosen Stack**: Option A - Next.js Full-Stack
- **Timeline**: 4 weeks (accelerated for speed to market)
- **Priority**: Speed to Market
- **Approach**: Parallel agents, minimal feature set, phased rollout

### 4-Week Timeline

| Week | Focus | Deliverables |
|------|-------|--------------|
| **Week 1** | Foundation | Next.js project, PostgreSQL, Prisma, 22 products migrated |
| **Week 2** | Backend API | Authentication, Product API, Order API, Admin API |
| **Week 3** | Frontend Migration | TypeScript migration, Next.js pages, state management |
| **Week 4** | Integration & Launch | Razorpay integration, testing, deployment, monitoring |

See [`MIGRATION_PLAN.md`](file:///Users/sachin/Downloads/ANUKOOL/MIGRATION_PLAN.md) for detailed breakdown.

---

## Key Technologies

### Current Stack (React SPA)
- **React 18.3** - UI framework
- **Vite 6.4** - Build tool
- **Custom CSS** - Styling (no framework)
- **Lucide React** - Icons
- **TypeSafe AI** - Gift recommendations
- **localStorage** - Data persistence

### Target Stack (Next.js Full-Stack)
- **Next.js 15** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **shadcn/ui** - UI components
- **Prisma** - ORM
- **PostgreSQL** - Database (Supabase/Neon)
- **NextAuth.js v5** - Authentication
- **Razorpay** - Payment gateway
- **Cloudflare R2** - Asset CDN
- **Vercel** - Deployment

---

## Agent Coordination System

The project uses a multi-agent coordination system to enable seamless handoffs between AI agents.

### Key Files

1. **[`AGENTS.md`](file:///Users/sachin/Downloads/ANUKOOL/AGENTS.md)** - Agent orchestration protocol
   - Session entry/exit protocols
   - State machine for task tracking
   - Handoff procedures
   - Emergency recovery

2. **[`WORKLOG.md`](file:///Users/sachin/Downloads/ANUKOOL/WORKLOG.md)** - Live progress tracking
   - Current status overview
   - Completed/in-progress/pending tasks
   - Known issues & blockers
   - Handoff summaries

3. **[`MIGRATION_PLAN.md`](file:///Users/sachin/Downloads/ANUKOOL/MIGRATION_PLAN.md)** - Detailed migration plan
   - 4-week timeline
   - Phase-by-phase breakdown
   - Verification gates
   - Risk assessment

### How to Resume Work

When you start a session:

```bash
# 1. Read coordination docs
cat AGENTS.md WORKLOG.md MIGRATION_PLAN.md

# 2. Check git state
git status
git log -5 --oneline

# 3. Verify current state
npm test
npm run build

# 4. Understand what's next
# Read WORKLOG.md "Next Steps" section
# Read MIGRATION_PLAN.md current phase
```

When you leave a session:

```bash
# 1. Update WORKLOG.md
# Mark current task status
# Add handoff summary

# 2. Commit changes
git add .
git commit -m "type(scope): description"

# 3. Verify
npm test && npm run build
```

---

## Current Implementation Details

### Product Catalog

**Location**: [`src/App.jsx`](file:///Users/sachin/Downloads/ANUKOOL/src/App.jsx) (lines 45-600)

**Current State**: 22 products hardcoded in `seedProducts` array

**Migration Plan**:
- Extract to Prisma seed script
- Upload images to Cloudflare R2
- Store in PostgreSQL database
- Fetch via API routes

### Agentic Commerce API

**Location**: [`src/lib/agenticCommerce.js`](file:///Users/sachin/Downloads/ANUKOOL/src/lib/agenticCommerce.js)

**Purpose**: AI agent tool endpoints for autonomous shopping

**Endpoints**:
- `search_kits` - Multi-parameter product search
- `get_kit_details` - Deep product inspection
- `estimate_shipping` - Postal code shipping calculation
- `create_agentic_order` - Token-constrained order creation

**Migration Plan**: Move to Next.js API routes

### Multi-Currency Engine

**Location**: [`src/lib/currency.js`](file:///Users/sachin/Downloads/ANUKOOL/src/lib/currency.js)

**Supported Currencies**: INR, USD, GBP, EUR, AED, CAD

**Migration Plan**: Keep as utility, integrate with real-time exchange rates API

### TypeSafe AI Integration

**Location**: [`src/lib/typesafe.js`](file:///Users/sachin/Downloads/ANUKOOL/src/lib/typesafe.js)

**Purpose**: AI-powered gift recommendations

**Migration Plan**: Keep integration, add backend API key management

---

## Testing & Verification

### Current Test Suite

**Location**: [`tests/`](file:///Users/sachin/Downloads/ANUKOOL/tests/)

**Test Runner**: Node.js native test runner (`node:test`)

**Tests**: 19 tests covering:
- Cart business logic
- Currency conversion
- Catalog integrity
- Agentic commerce feed validation
- WCAG accessibility

**Running Tests**:
```bash
npm test
```

**Expected Output**: Exit code 0, 19/19 tests passing

### RLVR Protocol

Every task must satisfy:
- ✅ `npm test` exit code 0
- ✅ `npm run build` exit code 0
- ✅ No console errors in browser

**Never proceed without verification.**

---

## Deployment

### Current Deployment

**Method**: Cloudflare Tunnel
**URL**: https://supporters-photographic-utility-tomato.trycloudflare.com
**Type**: Static SPA

**Command**:
```bash
cloudflared tunnel --url http://127.0.0.1:5173
```

### Target Deployment

**Method**: Vercel
**Type**: Next.js full-stack app
**Database**: Supabase or Neon (PostgreSQL)
**Assets**: Cloudflare R2

**Deployment Plan**: Week 4, Days 26-27

---

## External Services Required

### For Migration

| Service | Purpose | Account Status |
|---------|---------|----------------|
| PostgreSQL | Database | ❌ Not set up |
| Supabase/Neon | Database hosting | ❌ Not set up |
| Razorpay | Payment gateway | ❌ Not set up |
| Cloudflare R2 | Asset CDN | ❌ Not set up |
| Resend | Email notifications | ❌ Not set up |
| Sentry | Error tracking | ❌ Not set up |
| Vercel | Deployment | ❌ Not set up |

### Action Required

You need to set up accounts for these services before Phase 4 (Integration & Launch).

---

## Common Tasks

### Starting Development Server

```bash
npm run dev
# Runs on http://127.0.0.1:5173
```

### Building for Production

```bash
npm run build
# Output in dist/ directory
```

### Running Tests

```bash
npm test
# Exit code 0 = success
```

### Previewing Production Build

```bash
npm run preview
# Serves dist/ on http://127.0.0.1:5173
```

### Adding a New Product

**Current (SPA)**: Edit [`src/App.jsx`](file:///Users/sachin/Downloads/ANUKOOL/src/App.jsx), add to `seedProducts` array

**Target (Next.js)**: Use admin panel or Prisma Studio

### Checking Git Status

```bash
git status
git log -5 --oneline
git diff
```

---

## Troubleshooting

### Tests Failing

1. Read error output carefully
2. Check git diff for recent changes
3. Identify root cause
4. Fix and re-run `npm test`
5. Only proceed when exit code 0

### Build Failing

1. Read build output
2. Check for syntax errors
3. Verify dependencies: `npm install`
4. Fix and re-run `npm run build`

### Port Already in Use

```bash
# Kill process on port 5173
lsof -ti:5173 | xargs kill -9
```

### Database Connection Issues

**Not applicable yet** - database not set up until Week 1, Days 3-4

---

## Communication & Updates

### Updating WORKLOG.md

After completing any task:

1. Mark task as completed
2. Update current status
3. Add to session log
4. Commit changes

### Commit Messages

Use conventional commit format:
```
type(scope): description

Examples:
feat(products): add product search API
fix(auth): resolve session persistence issue
docs(readme): update installation instructions
```

### Handoff Summary

When leaving session, add to WORKLOG.md:
```markdown
## Handoff Summary
- Agent: [Your Name]
- Time: [Timestamp]
- Completed: [List]
- In Progress: [Current task]
- Next Steps: [What to do next]
- Notes: [Important context]
```

---

## Project Philosophy

### RLVR Protocol

**Reinforcement Learning from Verifiable Rewards**

Every change must be verified:
- Inspect → Plan → Implement → Test → Self-Heal → Report
- Exit code 0 = Success ($R = +1.000$)
- Exit code ≠ 0 = Failure (must self-heal)

### Agent Coordination

- Read before write
- Verify before claim
- Document before commit
- Think before code

### Quality Standards

- TypeScript strict mode
- 100% test coverage for critical paths
- Lighthouse score > 90
- WCAG AA accessibility
- No console errors

---

## Resources

### Documentation

- [`README.md`](file:///Users/sachin/Downloads/ANUKOOL/README.md) - Project overview
- [`docs/ARCHITECTURE.md`](file:///Users/sachin/Downloads/ANUKOOL/docs/ARCHITECTURE.md) - System architecture
- [`docs/AGENTIC_COMMERCE_API.md`](file:///Users/sachin/Downloads/ANUKOOL/docs/AGENTIC_COMMERCE_API.md) - API documentation
- [`TODO.md`](file:///Users/sachin/Downloads/ANUKOOL/TODO.md) - Feature roadmap

### Business Planning

- [`ANUKOOL_PLAN/`](file:///Users/sachin/Downloads/ANUKOOL/ANUKOOL_PLAN/) - Business strategy, financials, GTM

### Coordination

- [`AGENTS.md`](file:///Users/sachin/Downloads/ANUKOOL/AGENTS.md) - Agent protocol
- [`WORKLOG.md`](file:///Users/sachin/Downloads/ANUKOOL/WORKLOG.md) - Progress tracking
- [`MIGRATION_PLAN.md`](file:///Users/sachin/Downloads/ANUKOOL/MIGRATION_PLAN.md) - Migration plan
- [`CLAUDE.md`](file:///Users/sachin/Downloads/ANUKOOL/CLAUDE.md) - Claude instructions

---

## Quick Reference Card

### Essential Commands

```bash
# Start dev server
npm run dev

# Run tests
npm test

# Build production
npm run build

# Git status
git status

# Read coordination docs
cat AGENTS.md WORKLOG.md MIGRATION_PLAN.md
```

### Key Files to Read

1. `AGENTS.md` - Agent protocol
2. `WORKLOG.md` - Current state
3. `MIGRATION_PLAN.md` - Migration plan
4. `docs/ARCHITECTURE.md` - System design

### Verification Checklist

- [ ] Tests pass (`npm test` exit code 0)
- [ ] Build succeeds (`npm run build` exit code 0)
- [ ] Git status clean
- [ ] WORKLOG.md updated
- [ ] Changes committed

---

## Contact & Support

### Project Owner

**V K Enterprises, Jaipur**
- Brand: ANUKOOL (अनुकूल)
- Heritage: 40+ years in textiles
- Location: Jaipur, Rajasthan, India

### Technical Contact

For technical questions or blockers:
1. Check `WORKLOG.md` for known issues
2. Check `MIGRATION_PLAN.md` for current phase
3. Document blocker in `WORKLOG.md`
4. Notify via appropriate channel

---

## Next Steps for CPU

1. **Read Coordination Docs** (30 min)
   - Read `AGENTS.md`
   - Read `WORKLOG.md`
   - Read `MIGRATION_PLAN.md`

2. **Verify Current State** (15 min)
   - Run `npm test`
   - Run `npm run build`
   - Check `git status`

3. **Understand Architecture** (45 min)
   - Read `docs/ARCHITECTURE.md`
   - Read `README.md`
   - Browse source code structure

4. **Set Up External Services** (2-4 hours)
   - Create Supabase/Neon account
   - Create Razorpay account
   - Create Cloudflare R2 account
   - Create Vercel account

5. **Begin Migration** (Week 1)
   - Start Phase 1: Foundation
   - Follow `MIGRATION_PLAN.md` Day 1-2 tasks
   - Update `WORKLOG.md` as you progress

---

## Success Metrics

### Technical Success
- ✅ All tests passing
- ✅ Build succeeds
- ✅ TypeScript compilation succeeds
- ✅ Page load time < 2s
- ✅ Lighthouse score > 90

### Business Success
- ✅ Users can browse products
- ✅ Users can add to cart
- ✅ Users can complete checkout
- ✅ Admin can manage products
- ✅ Orders are tracked
- ✅ Payments are processed

### Operational Success
- ✅ Error tracking active
- ✅ Analytics active
- ✅ CI/CD pipeline working
- ✅ Backup strategy in place
- ✅ Monitoring alerts configured

---

**Welcome to ANUKOOL!** This project combines centuries-old Rajasthani craftsmanship with modern full-stack web development. Your work will enable artisans to reach global customers while preserving traditional textile heritage.

**Remember**: Always verify before claiming done. Exit code 0 is the only acceptable result.
