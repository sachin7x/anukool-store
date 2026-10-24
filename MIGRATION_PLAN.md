# ANUKOOL Migration Plan - Option A: Next.js Full-Stack

> **Status**: ACTIVE - Implementation in Progress
> **Last Updated**: 2026-10-24 15:00 UTC
> **Stack Choice**: ✅ Option A Selected
> **Priority**: Speed to Market (Accelerated 4-week timeline)

---

## Stack Decision

**Chosen Stack**: Option A - Next.js Full-Stack
- **Frontend**: Next.js 15 (App Router) + TypeScript
- **Styling**: Tailwind CSS + shadcn/ui
- **State**: Zustand + React Query
- **Backend**: Next.js API Routes (Node.js)
- **Database**: PostgreSQL + Prisma ORM
- **Authentication**: NextAuth.js v5 (Auth.js)
- **Payment**: Razorpay (India)
- **Storage**: Cloudflare R2 (CDN)
- **Email**: Resend
- **Monitoring**: Sentry + Vercel Analytics
- **CI/CD**: GitHub Actions
- **Deployment**: Vercel

**Timeline**: 4 weeks (accelerated for speed to market)
**Original Estimate**: 6-8 weeks
**Acceleration Strategy**: Parallel work, minimal feature set, phased rollout

---

## 4-Week Accelerated Timeline

### Week 1: Foundation (Days 1-7)

**Goal**: Set up Next.js project, database, and core infrastructure

**Days 1-2: Project Initialization**
- [ ] Initialize Next.js 15 project with TypeScript
- [ ] Configure Tailwind CSS + shadcn/ui
- [ ] Set up ESLint + Prettier
- [ ] Configure environment variables (.env.local)
- [ ] Set up Prisma with PostgreSQL (Supabase/Neon)
- [ ] Configure git repository structure
- **Verification**: `npm run dev` starts successfully, Prisma connects to DB

**Days 3-4: Database Schema**
- [ ] Design Product schema (22 kits + variants)
- [ ] Design User schema (authentication)
- [ ] Design Order schema (transactions)
- [ ] Design Inventory schema (stock management)
- [ ] Write Prisma schema file
- [ ] Run initial migration
- **Verification**: Prisma Studio shows schema, migration applies successfully

**Days 5-6: Data Migration**
- [ ] Extract 22 products from src/App.jsx
- [ ] Transform to Prisma seed format
- [ ] Migrate assets to Cloudflare R2
- [ ] Update product image URLs to R2 CDN
- [ ] Run database seed script
- **Verification**: 22 products in database, images load from R2

**Day 7: Testing Setup**
- [ ] Set up Vitest for unit tests
- [ ] Set up Playwright for E2E tests
- [ ] Write initial test for database connection
- [ ] Write initial test for product fetching
- **Verification**: Tests pass, coverage >50%

---

### Week 2: Backend API (Days 8-14)

**Goal**: Build all backend APIs for products, auth, orders

**Days 8-9: Authentication**
- [ ] Install NextAuth.js v5
- [ ] Configure OAuth providers (Google, GitHub)
- [ ] Configure credentials provider (email/password)
- [ ] Set up session management
- [ ] Create login/register pages
- **Verification**: Can sign up, log in, session persists

**Days 10-11: Product API**
- [ ] Create API route: GET /api/products
- [ ] Create API route: GET /api/products/[id]
- [ ] Create API route: GET /api/products/search
- [ ] Implement pagination
- [ ] Add caching with React Query
- **Verification**: API returns products, pagination works

**Days 12-13: Order API**
- [ ] Create API route: POST /api/orders
- [ ] Implement order validation
- [ ] Create API route: GET /api/orders/[id]
- [ ] Create API route: GET /api/orders/user/[userId]
- [ ] Add order status tracking
- **Verification**: Can create order, retrieve order history

**Day 14: Admin API**
- [ ] Create API route: POST /api/admin/products
- [ ] Create API route: PUT /api/admin/products/[id]
- [ ] Create API route: DELETE /api/admin/products/[id]
- [ ] Add admin role checking
- **Verification**: Admin can CRUD products, non-admin blocked

---

### Week 3: Frontend Migration (Days 15-21)

**Goal**: Migrate React SPA to Next.js with TypeScript

**Days 15-16: Core Components**
- [ ] Migrate AnukoolLayout to Next.js layout
- [ ] Migrate ProductCard to TypeScript
- [ ] Migrate navigation to Next.js Link
- [ ] Set up shadcn/ui components
- **Verification**: Layout renders, navigation works

**Days 17-18: Pages Migration**
- [ ] Migrate homepage to Next.js page
- [ ] Migrate ProductPage to Next.js page
- [ ] Migrate other pages (Story, FAQ, etc.)
- [ ] Implement dynamic routing for products
- **Verification**: All pages render, routing works

**Days 19-20: Interactive Components**
- [ ] Migrate BlockPrintSimulatorModal
- [ ] Migrate GiftConciergeModal
- [ ] Migrate cart drawer
- [ ] Integrate with React Query for state
- **Verification**: Modals work, cart persists

**Day 21: State Management**
- [ ] Set up Zustand for client state
- [ ] Migrate localStorage to Zustand
- [ ] Integrate React Query for server state
- [ ] Remove old localStorage logic
- **Verification**: State persists, no localStorage dependency

---

### Week 4: Integration & Launch (Days 22-28)

**Goal**: Payment integration, testing, deployment

**Days 22-23: Payment Integration**
- [ ] Set up Razorpay account
- [ ] Install Razorpay SDK
- [ ] Create API route: POST /api/payment/create-order
- [ ] Implement payment webhook handler
- [ ] Add payment verification
- **Verification**: Can create Razorpay order, payment completes

**Days 24-25: Testing & QA**
- [ ] Run E2E tests with Playwright
- [ ] Test all user flows (browse, cart, checkout)
- [ ] Test admin flows (product CRUD)
- [ ] Fix bugs found in testing
- **Verification**: All E2E tests pass

**Days 26-27: Deployment**
- [ ] Set up Vercel project
- [ ] Configure environment variables
- [ ] Set up PostgreSQL (Supabase/Neon)
- [ ] Set up Cloudflare R2 for assets
- [ ] Configure custom domain
- **Verification**: Deployed to Vercel, site loads

**Day 28: Launch**
- [ ] Set up Sentry for error tracking
- [ ] Set up Vercel Analytics
- [ ] Run smoke tests on production
- [ ] Monitor for errors
- [ ] Document final state
- **Verification**: Production live, no critical errors

---

## Phase-by-Phase Breakdown

### Phase 1: Foundation (Week 1)
**Deliverables**:
- Next.js 15 project with TypeScript
- PostgreSQL database with Prisma
- 22 products migrated to database
- Assets on Cloudflare R2
- Testing infrastructure (Vitest + Playwright)

**Verification Gates**:
- ✅ `npm run dev` starts without errors
- ✅ Prisma connects to database
- ✅ 22 products seeded successfully
- ✅ All images load from R2 CDN
- ✅ Unit tests pass (exit code 0)

### Phase 2: Backend API (Week 2)
**Deliverables**:
- NextAuth.js authentication
- Product CRUD API
- Order processing API
- Admin panel API
- API documentation

**Verification Gates**:
- ✅ Can sign up and log in
- ✅ All API routes return correct data
- ✅ API tests pass (exit code 0)
- ✅ Admin role enforcement works

### Phase 3: Frontend Migration (Week 3)
**Deliverables**:
- All components migrated to TypeScript
- Next.js routing implemented
- shadcn/ui components integrated
- Zustand + React Query state management
- All pages functional

**Verification Gates**:
- ✅ All pages render without errors
- ✅ TypeScript compilation succeeds
- ✅ E2E tests pass (exit code 0)
- ✅ No localStorage dependency

### Phase 4: Integration & Launch (Week 4)
**Deliverables**:
- Razorpay payment integration
- CI/CD pipeline (GitHub Actions)
- Production deployment (Vercel)
- Error tracking (Sentry)
- Analytics (Vercel Analytics)

**Verification Gates**:
- ✅ Payment flow completes successfully
- ✅ Deployment to Vercel succeeds
- ✅ Smoke tests pass on production
- ✅ Monitoring active

---

## Risk Assessment

| Risk | Probability | Impact | Mitigation |
|------|-------------|--------|------------|
| Data migration errors | Medium | High | Backup existing data, test migration in staging, keep old SPA as fallback |
| Payment integration delays | Low | Critical | Start Razorpay setup early, have Stripe as backup option |
| TypeScript migration issues | Medium | Medium | Migrate incrementally, use `any` type initially if needed |
| Performance regression | Low | Medium | Load testing before launch, use Next.js caching |
| SEO impact during migration | Low | High | Implement proper meta tags, use Next.js SSG for key pages |
| Database scaling issues | Low | Medium | Start with managed PostgreSQL (Supabase/Neon), scale as needed |
| Asset CDN issues | Low | Medium | Test R2 setup thoroughly, keep local fallback |

---

## Rollback Strategy

### If Phase 1 Fails (Foundation)
- **Rollback**: Keep current React SPA
- **Recovery**: Revert git to pre-migration state
- **Data Impact**: None (no data migration yet)

### If Phase 2 Fails (Backend API)
- **Rollback**: Keep frontend on SPA, add backend later
- **Recovery**: Continue with localStorage for data
- **Data Impact**: None (no live data yet)

### If Phase 3 Fails (Frontend Migration)
- **Rollback**: Keep Next.js backend, use old React frontend
- **Recovery**: Incremental component migration
- **Data Impact**: Database data preserved

### If Phase 4 Fails (Launch)
- **Rollback**: Deploy to staging only
- **Recovery**: Fix issues in staging, retry launch
- **Data Impact**: Production database not affected

---

## Technology Details

### Database Schema (Prisma)

```prisma
model Product {
  id          String   @id @default(cuid())
  name        String
  description String
  price       Decimal
  images      String[]
  category    String
  stock       Int
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
}

model User {
  id            String    @id @default(cuid())
  email         String    @unique
  name          String?
  password      String?
  role          String    @default("customer")
  orders        Order[]
  createdAt     DateTime  @default(now())
}

model Order {
  id          String   @id @default(cuid())
  userId      String
  user        User     @relation(fields: [userId], references: [id])
  items       Json
  total       Decimal
  status      String
  createdAt   DateTime @default(now())
}
```

### Environment Variables

```env
# Database
DATABASE_URL="postgresql://..."

# NextAuth
NEXTAUTH_SECRET="..."
NEXTAUTH_URL="https://anukool.com"

# Razorpay
RAZORPAY_KEY_ID="..."
RAZORPAY_KEY_SECRET="..."

# Cloudflare R2
R2_ACCOUNT_ID="..."
R2_ACCESS_KEY_ID="..."
R2_SECRET_ACCESS_KEY="..."
R2_BUCKET_NAME="anukool-assets"

# Resend (Email)
RESEND_API_KEY="..."

# Sentry
NEXT_PUBLIC_SENTRY_DSN="..."
```

---

## Deployment Checklist

### Pre-Launch Checklist
- [ ] All tests passing (unit + E2E)
- [ ] Database migrations applied
- [ ] Environment variables configured
- [ ] Razorpay account verified
- [ ] Cloudflare R2 configured
- [ ] Custom domain configured
- [ ] SSL certificate active
- [ ] Error tracking (Sentry) configured
- [ ] Analytics (Vercel Analytics) configured
- [ ] CI/CD pipeline active

### Launch Day Checklist
- [ ] Database backup created
- [ ] Smoke tests pass on production
- [ ] Payment flow tested with real transaction
- [ ] Email notifications tested
- [ ] Admin panel accessible
- [ ] Monitoring alerts configured
- [ ] Team notified of launch
- [ ] Rollback plan documented

---

## Parallel Work Strategy

To achieve 4-week timeline, work will be split across concurrent agents:

### Agent 1: Database & Backend (Days 1-14)
- Database schema design
- Prisma setup
- API routes development
- Authentication implementation

### Agent 2: Frontend Migration (Days 8-21)
- Component migration to TypeScript
- Next.js page structure
- State management setup
- UI component integration

### Agent 3: Integration & Testing (Days 15-28)
- Payment integration
- E2E testing
- CI/CD setup
- Deployment configuration

### Agent 4: Assets & Infrastructure (Days 1-7)
- Cloudflare R2 setup
- Asset migration
- Monitoring setup
- Documentation

---

## Dependencies

### External Services Required
- [ ] PostgreSQL database (Supabase or Neon)
- [ ] Razorpay account
- [ ] Cloudflare R2 account
- [ ] Resend account (email)
- [ ] Sentry account (error tracking)
- [ ] Vercel account (deployment)
- [ ] Custom domain (anukool.com or similar)

### Prerequisites
- [ ] Node.js 20.x installed
- [ ] Git access
- [ ] GitHub account
- [ ] Credit card for Razorpay verification

---

## Success Criteria

### Technical Success
- ✅ All tests passing (unit + E2E)
- ✅ Build succeeds without errors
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

## Notes for Implementing Agent

**When implementing this plan**:
1. Follow the 4-week timeline strictly
2. Use parallel agents where possible (see Parallel Work Strategy)
3. Update WORKLOG.md after each task completion
4. Commit frequently with conventional commit messages
5. Verify each phase with the specified gates before proceeding
6. If blocked, document in WORKLOG.md and notify user

**Reference files**:
- `ARCHITECTURE.md` - Current system design
- `TODO.md` - Feature roadmap
- `AGENTS.md` - Agent coordination protocol
- `WORKLOG.md` - Current progress tracking
- `CLAUDE.md` - Claude-specific instructions
- `CPU_DOCUMENTATION.md` - CPU onboarding guide
