# Elite Nonveg

Interactive React prototype for a fresh meat and seafood commerce business in Hyderabad. The project includes a customer storefront, an operations admin dashboard and a rider delivery module in one clean, component-based codebase.

> **Demo mode:** all data lives in browser `localStorage`. Login uses OTP `1234`, payments are simulated, and integrations (Razorpay, WhatsApp, social posting, AI assistant) are local previews only.

## Quick start

```bash
cd G:\Elite-Nonveg
npm install
npm run dev
```

Open `http://localhost:5173`.

Production build:

```bash
npm run build
npm run preview
```

The app uses hash routing, so it works on static hosts without server rewrite rules.

## What is included

### Customer storefront

- Responsive home page with category browsing, pincode availability and product recommendations
- Shop with search, voice search (where supported), image-search preview, filters and sorting
- Product detail with pack sizes, cutting styles, reviews, delivery checks and related products
- Cart drawer, full cart, coupon application and one-page checkout
- UPI / card / COD / wallet payment simulation
- Order list and live-style tracking timeline
- Demo OTP login, saved addresses, wishlist, recently viewed products, membership, wallet and referrals
- Rider application form with city, pincode, bike and KYC fields
- Local AI-style assistant for common questions

### Operations admin (`#/admin`)

- Side menu grouped into Overview, Orders & POS, Products & Stock, Customers & CRM, Growth & Loyalty, Delivery & Quality and Administration
- Dashboard with KPIs, weekly chart, order pipeline and low-stock alerts
- Analytics with JSON report exports and an AI demand-forecast preview
- Kanban order board with stage updates and rider assignment
- POS & label print view and fish pre-bookings
- Product CRUD with pricing, stock, cutting styles and local image selection
- Inventory & stock with low-stock filters and one-click restock suggestions
- Category, cutting-style and delivery-pincode management
- Customers, drop-off lead recovery, support tickets and bulk/corporate enquiries
- Review moderation
- Social studio, SEO blog calendar, campaigns and coupons
- Membership plans, referral settings and wallet snapshot
- Riders & KYC onboarding with shift controls
- Quality & hygiene SOPs and security/compliance checklists
- Role-based navigation preview (Owner / Operations / Growth)
- Delivery/payment configuration and demo-state export/reset

### Rider module (`#/rider`)

- Assigned order cards with call and navigation actions
- Delivery confirmation that updates customer tracking
- Performance dashboard
- Zone-based route planner and cold-chain handover checklist

## Requirement coverage map

| Requirement | Where it lives |
| --- | --- |
| Product categories (raw, ready-to-cook, pickles, prawns) | Storefront nav + Admin → Products & Stock |
| OTP login, profile, addresses, wishlist, recently viewed | Storefront → Account / Wishlist / header |
| Search, filters, sorting, badges, product images | Storefront → Shop + Product detail |
| Cart, weight/cutting choices, slots, coupons | Cart drawer, Cart, Checkout |
| COD, UPI, cards, wallet | Checkout payment options |
| Tracking, rider assignment, notifications | Customer order detail + Admin order board + Rider module |
| Ratings and reviews | Product detail + Admin → Reviews & Comments |
| Delivery model, zones, cold chain | Admin → Delivery & Payments / Quality & Hygiene / Riders & KYC |
| Inventory and low-stock alerts | Admin → Inventory & Stock |
| Customer management and support | Admin → Customers, Support Tickets |
| Reports and analytics | Admin → Analytics & Reports |
| Bulk/corporate orders and memberships | Admin → Bulk & Corporate Orders / Membership & Rewards |
| Hygiene, security, FSSAI and policies | Admin → Quality & Hygiene / Security & Compliance + storefront footer |
| Rider login, assignments, navigation, KYC | Rider module + Admin → Riders & KYC + storefront Rider Join Us |
| AI demand prediction | Admin → AI Demand Forecast (rule-based preview) |

## Project structure

```text
src/
├── app/                 # Context providers: store, toast, UI state
├── components/
│   ├── layout/          # Header, footer, drawers and app shells
│   ├── storefront/      # Product card and filters
│   └── ui/              # Reusable modal, fields, badges, rating, empty state
├── data/                # Seed catalogue, categories and demo records
├── pages/
│   ├── storefront/      # Customer pages
│   ├── admin/           # Operations pages
│   └── rider/           # Delivery partner pages
├── styles/              # Design tokens, base rules and per-surface styles
├── utils/               # Formatting and pricing helpers
├── App.jsx              # Route configuration
└── main.jsx             # Application entry point
public/images/           # Local demo photos (works offline)
```

## Design system

Colours follow the supplied v14 admin reference:

| Token | Value |
| --- | --- |
| Brand red | `#D32323` |
| Deep red | `#A91818` |
| Ink | `#141518` |
| Charcoal | `#22242A` |
| Muted | `#64748B` |
| Line | `#E2E6EC` |
| Canvas | `#F6F7F9` |

Shared design tokens are in `src/styles/tokens.css`; reusable primitives are in `src/styles/base.css`.

## Demo tips

- Press `/` to focus storefront search.
- Use `#/admin` and the **View as** selector to preview team permissions.
- Use `#/rider` and switch riders from the header to test assignments.
- Admin → **Reset** restores the original seed data. Admin → **Export** downloads the current demo state.
- Coupons: `FIRST50` (₹50 off above ₹299) and `FRESH10` (10% off above ₹599).
- Fish/seafood products require a next-day slot at checkout.

## Moving to a real backend

State shapes in `src/data/seed.js` are intentionally close to API responses. Replace the reducer in `src/app/StoreContext.jsx` with server calls (Node + MongoDB is a suitable next step), keep the presentational components, and wire real auth, payments, OTP, notifications and storage behind the same actions.

## Production checklist

- HTTPS/SSL, CDN and firewall rules (Cloudflare)
- Server-side token auth and encrypted personal data
- Verified payment gateway webhooks and refund flows
- Real OTP/SMS/email provider with rate limits
- Object storage for product media and regular backups
- FSSAI and local compliance review before going live
# Production ERP completion (added)

This repo now includes a **production-oriented ERP foundation** in addition to the demo frontend:

## Added backend (`/server`)
- Node/Express API + SQLite (WAL) for persistent DB.
- JWT password login + OTP request/verify endpoints.
- Server-side RBAC middleware (`Owner`, `Operations`, `Growth`, `Customer`).
- Persistent immutable-style audit log table (`audit_logs`, append-only usage).
- ERP collections API (`/api/erp/*`) for products/orders/customers/stock/finance entities.
- Accounting entries + P&L endpoint (`/api/accounting/*`).
- Approvals/workflow endpoint (`/api/approvals/*`).
- Integration endpoints with mock fallback: Razorpay order/verify/webhook, WhatsApp, SMS, Email (SMTP).

## Environment
- Frontend: copy `.env.example` to `.env`, set `VITE_API_URL=http://localhost:4000/api`
- Backend: copy `server/.env.example` to `server/.env`, set `JWT_SECRET`, SMTP/Razorpay/WhatsApp/SMS credentials.

## Run backend
```bash
cd server
npm install
npm run migrate
npm run seed
npm run dev
```
Default owner: `owner@elitenonveg.com` / `Admin@123`

## Run frontend
```bash
npm install
npm run dev
```

## Production hardening checklist (must-do before go-live)
- Move SQLite to managed Postgres/MySQL; add migrations and backups.
- Replace demo OTP/static code with real SMS provider and rate limits.
- Use real Razorpay keys + webhook signature validation in secure env.
- Configure WhatsApp Cloud API / SMS / SMTP credentials.
- Put API behind HTTPS, reverse proxy, CORS allowlist, secrets manager.
- Add server-side validation for every collection schema (Zod), pagination, and optimistic concurrency/version checks.
- Add immutable audit storage policy (DB append-only role/WORM backups).
- Add approval enforcement in business flows (refunds, credit notes, stock adjustments, payouts).
- Add GST/tax engine rules per item/category/state and accounting ledger postings for every transaction.
- Add monitoring, error tracking, centralized logs, and automated tests/CI.
