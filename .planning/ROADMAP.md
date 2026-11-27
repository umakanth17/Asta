# Roadmap: SheetCraft v1.0

## Overview

Five-phase execution plan aligned directly with `docs/prd/PRD-sheetcraft.md` (§24 Development Roadmap & §28 MVP Acceptance Criteria).

## Phases

- [x] **Phase 1: Website Foundation & Storefront UI/UX** — Responsive multi-page storefront, brand design system (`#243B2C`, `#C8F36A`, `#F5F5EF`, `#E5ECD9`), catalog search/filter/sort, interactive spreadsheet previews, and persistent cart
- [x] **Phase 2: Digital Products & Deliverables** — Real `.xlsx` Excel workbooks, `.csv` exports, `.pdf` setup guides, Google Sheets copy/view links, bespoke SVG previews, and 1 free sample CSV
- [x] **Phase 3: E-Commerce, Payments & Secure Delivery** — SQLite database (`users`, `products`, `product_files`, `carts`, `orders`, `payments`, `downloads`, `coupons`, `reviews`, `email_logs`, `contact_messages`), coupon validation, checkout API, HMAC-signed webhook verification, private `storage/products/` delivery, expiring signed URLs, and My Downloads
- [x] **Phase 4: Admin Dashboard & Customer Accounts** — Customer registration/login/password reset/order history, guest order lookup, role-protected Admin Dashboard with KPIs, product CRUD, coupon CRUD, refunds, and email resend
- [x] **Phase 5: Security Hardening & Verification** — Scrypt password hashing, rate limiting, path traversal guards, lint/typecheck/`next build` pass, and live E2E verification across all routes & downloads

## Progress

| Phase | Plans Complete | Status | Completed |
|-------|----------------|--------|-----------|
| 1. Website Foundation & Storefront UI/UX | 1/1 | Complete | 2026-11-27 |
| 2. Digital Products & Deliverables | 1/1 | Complete | 2026-11-27 |
| 3. E-Commerce, Payments & Secure Delivery | 1/1 | Complete | 2026-11-27 |
| 4. Admin Dashboard & Customer Accounts | 1/1 | Complete | 2026-11-27 |
| 5. Security Hardening & Verification | 1/1 | Complete | 2026-11-27 |
