# SheetCraft — Excel & Google Sheets Templates

## What This Is

SheetCraft is an international e-commerce storefront (`sheetcraft-excel.hatchable.site`) selling ready-to-use Microsoft Excel and Google Sheets templates for individuals, students, freelancers, fitness enthusiasts, and small businesses. Customers can browse templates, inspect live spreadsheet previews, purchase via one-time USD checkout, and securely download `.xlsx`, `.csv`, `.pdf` guides, and Google Sheets copy links.

## Core Value

Turn paid spreadsheet discovery into verified, instant digital delivery — customers preview real, polished templates and receive secure `.xlsx`, Google Sheets copy, `.csv`, and `.pdf` assets only after server-verified payment.

## Business Context

- **Customer**: Global individuals, students, employees, freelancers, fitness enthusiasts, and small businesses (ages 18–45 across US, UK, Canada, Australia, India, and international markets)
- **Revenue model**: One-time digital product sales in USD (`$6–$12` individual templates, `$29` Starter Bundle of all 6 templates)
- **Success metric**: Checkout completion rate, monthly bundle & individual sales, average order value, and zero unverified download leaks
- **Strategy notes**: [PRD-sheetcraft.md](file:///Users/umakanth/.gemini/antigravity/scratch/sheetcraft/docs/prd/PRD-sheetcraft.md)

## Requirements

### Validated

(None yet in this repository — PRD §27 notes an initial reference deployment with Homepage, Product Catalogue, Category Filters, Product Detail pop-ups, and Sample CSV downloads; actual paid templates, cart, payments, delivery, and admin remain pending.)

### Active

- [ ] **Phase 1**: Complete responsive storefront UI/UX (Home, Shop with category/price/search, Product Details with live spreadsheet previews, About, FAQ, Contact, Legal pages, Cart & Checkout UI shell) aligned to `design-system/sheetcraft/MASTER.md`
- [ ] **Phase 2**: Create all 6 production spreadsheet templates (`.xlsx`, `.csv`, Google Sheets copy/view links, `.pdf` user guides, and high-res previews) + `$29` Starter Bundle
- [ ] **Phase 3**: E-commerce backend, PostgreSQL schema, cart persistence, coupon validation, payment integration with server-side webhook verification, private file storage, expiring download links, My Downloads, and transactional emails
- [ ] **Phase 4**: Customer accounts (register/login/reset/order history), guest checkout lookup, and Admin dashboard (product/file CRUD, order/refund management, sales & funnel analytics)
- [ ] **Phase 5**: End-to-end payment/download QA, WCAG 2.2 AA & `< 3s` performance verification, SEO metadata, analytics/error monitoring, India cross-border compliance checks, and public launch

### Out of Scope

- Subscription / recurring membership billing — v1 uses one-time purchases only (deferred to PRD §26 Future Enhancements)
- AI-assisted in-browser spreadsheet customization — deferred to v2+
- Affiliate/referral portal — deferred to v2+

## Context

- PRD specifies 6 initial templates + 1 Starter Bundle (`Monthly Budget Planner $9`, `Business Finance Kit $12`, `Weekly Task & Goal Planner $8`, `Gym & Workout Tracker $9`, `Savings Goal Tracker $6`, `Habit & Routine Tracker $7`, `SheetCraft Starter Bundle $29`).
- Recommended stack (PRD §17): React/Next.js frontend & server (or FastAPI backend), PostgreSQL + Supabase Auth, Supabase Storage / S3 for private files, Stripe / PayPal / India-supported international gateway, Resend for emails, Vercel/Hatchable hosting, GA + Sentry.
- Brand colors (PRD §16): Forest Green `#243B2C`, Lime Green `#C8F36A`, Off White `#F5F5EF`, Soft Sage `#E5ECD9`.

## Constraints

- **Security (Critical)**: Never fulfill digital downloads from client-side success redirects; require server-side webhook/gateway verification and private expiring download URLs (`FR-09`, `FR-17`, PRD §20).
- **Compliance**: Operated from India for international USD sales — verify export-of-services GST, payment settlement, and RBI/FEMA requirements before live international charges (PRD §19).
- **Accessibility & Performance**: WCAG 2.2 AA target and `< 3s` load time for main pages (PRD §21).

## Key Decisions

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| Use `#243B2C` text on `#C8F36A` Lime CTAs | PRD §16 palette combined with WCAG 2.2 AA `>= 4.5:1` contrast requirement | — Pending |
| Separate private asset storage from `public/` | Prevents direct URL guessing of paid `.xlsx` / `.pdf` files | — Pending |
| Recommended Next.js App Router + Tailwind + shadcn/ui + PostgreSQL/Supabase | Matches PRD §17 & UI/UX Pro Max stack guidelines with unified SSR + API routes | — Pending user confirmation |

---
*Last updated: 2026-11-27 after PRD ingestion and GSD initialization*
