# RMS — Restaurant Management System

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js 16 (App Router), TypeScript, Tailwind CSS v4 |
| UI Kit | shadcn/ui + Lucide React |
| Backend | Next.js API Routes (Serverless) |
| Database | PostgreSQL + Prisma |
| Auth | NextAuth.js (Auth.js) with Credentials + Google + Apple |
| Cache | Upstash Redis / Vercel KV |
| Storage | Cloudinary |
| Payments | Razorpay + Stripe |
| Monitoring | Sentry |
| Hosting | Vercel (Hobby) |

---

## Progress

### Phase 1: Foundation — _Complete_

### Phase 2: Core Features — _Complete_

- [x] Authentication pages (Login, Register)
- [x] Auth API routes (sign-in, sign-up, session)
- [x] Menu Management CRUD (categories, items, variants, add-ons)
- [x] Menu Management API routes
- [x] Table Management (floor layout, status colors, occupancy timer)
- [x] Table Management API routes
- [x] Recipe mapping (menu item → ingredients) — UI + API

### Phase 3: Order Flow — _Complete_

- [x] Order placement API (with idempotency key)
- [x] Waiter order screen (table selection, menu browsing, item adding)
- [x] Order status management (ordered → preparing → ready → served)
- [x] Add/Void item with reason capture
- [x] KDS — Kitchen Display Screen (wall-mounted, touch-friendly)
- [x] KDS real-time polling (1s interval)
- [x] KDS item-level status and timer (yellow/red borders)
- [x] Sound notification on new order

### Phase 4: Billing & Payments — _Complete_

- [x] Auto-bill generation on all items served
- [x] Manual line items for uncatalogued charges
- [x] Discounts (flat/percentage) with reason code and approval threshold
- [x] Split bill (equal split)
- [x] GST auto-calculation per item category (5%, 12%, 18%, 28%)
- [x] GST-compliant invoice generation
- [x] 80mm thermal receipt print (ESC/POS via browser)
- [x] Razorpay integration (backend routes)
- [x] Stripe integration (payment intent)
- [x] Offline payment mode with reference notes
- [x] Refund flow (gateway + cash)
- [x] Payment audit trail

### Phase 5: Inventory — _Complete_

- [x] Ingredient CRUD
- [x] Recipe mapping (menu item → ingredient quantities)
- [x] Auto-deduction on order completion
- [x] Manual wastage/adjustment entries
- [x] Low-stock alerts (yellow < 20%, red < 10%)

### Phase 6: Analytics Dashboard — _Complete_

- [x] KPI cards (today revenue, active orders, tables occupied, low stock, staff on duty)
- [x] Revenue trend chart (7 days)
- [x] Order status breakdown
- [x] Best-selling items
- [x] Hourly order volume
- [x] Date range filter
- [x] PDF export (browser print)
- [x] Recent orders table (searchable, sortable)

### Phase 7: Polish & Launch — _In Progress_

- [x] QR menu pages (public, responsive)
- [x] Thermal printer formatting
- [x] Error, loading, and empty states for all screens
- [x] Sentry error monitoring integration
- [x] Security headers (CSP, X-Frame-Options, rate limiting)
- [x] Docker Compose for self-hosting
- [x] Test files (vitest)
- [ ] Performance optimization (bundle size, Lighthouse ≥ 90)
- [ ] UAT handover

---

## Project Structure

```
src/
├── app/
│   ├── (auth)/           # login, register
│   ├── (dashboard)/      # owner, waiter, chef, cashier
│   ├── api/v1/           # REST API routes
│   ├── layout.tsx
│   └── page.tsx          # Landing page
├── components/
│   ├── ui/               # shadcn components
│   ├── shared/           # Shared UI components
│   └── features/         # Feature-specific components
├── lib/
│   ├── auth.ts           # NextAuth config
│   ├── db.ts             # Prisma alias
│   ├── prisma.ts         # Prisma client singleton
│   ├── utils.ts          # Utilities
│   ├── validations.ts    # Zod schemas
│   ├── api.ts            # Client-side fetch wrapper
│   └── api-auth.ts       # Server-side auth helper
├── types/                # TypeScript types
├── store/                # State management (Zustand)
└── __tests__/            # Test files (vitest)
```

## Getting Started

```bash
# Install dependencies
npm install

# Copy environment variables
cp .env.example .env.local
# Edit .env.local with your credentials

# Run database migrations
npx prisma db push

# Seed the database
npm run seed

# Run development server
npm run dev

# Run tests
npm test
```

## API Conventions

- Base URL: `/api/v1/`
- Response envelope: `{ success: boolean, data?: T, error?: string, meta?: object }`
- Pagination: cursor-based, response includes `meta.cursor` and `meta.hasNextPage`
- Auth: JWT via HTTP-only cookies (NextAuth.js)
