# Requirements: SheetCraft v1.0

**Defined:** 2026-11-27
**Core Value:** Turn paid spreadsheet discovery into verified, instant digital delivery — customers preview real, polished templates and receive secure `.xlsx`, Google Sheets copy, `.csv`, and `.pdf` assets only after server-verified payment.

## v1 Requirements

Mapped directly from `docs/prd/PRD-sheetcraft.md` (FR-01–FR-18, Security, UI/UX, International, and Non-Functional sections).

### Storefront & Discovery

- [ ] **CAT-01** (`FR-01`): Display all 6 individual templates and the `$29` Starter Bundle on Homepage (featured) and Shop page with USD pricing, compatibility badges, and images
- [ ] **CAT-02** (`FR-02`): Search products by name/keyword on the Shop page
- [ ] **CAT-03** (`FR-03`): Filter products by category (`Personal Finance`, `Business`, `Productivity`, `Fitness & Habits`) and sort by price
- [ ] **CAT-04** (`FR-04`): Dedicated Product Details pages (`/products/[slug]`) with product images, description, key features, interactive spreadsheet preview, Excel & Google Sheets compatibility, usage instructions, and *Add to Cart*
- [ ] **UX-01**: Complete brand & trust pages: Home (with all 7 PRD §7 sections), About Us, FAQ, Contact, Privacy Policy, Terms & Conditions, Refund Policy
- [ ] **UX-02**: Responsive desktop & mobile layout (`375px`, `768px`, `1024px`, `1440px`), WCAG 2.2 AA contrast & keyboard navigation, `< 3s` page load target

### Digital Products

- [ ] **PROD-01**: Create all 6 production `.xlsx` Excel templates with working formulas, clean layout, and sample data (`Monthly Budget Planner`, `Business Finance Kit`, `Weekly Task & Goal Planner`, `Gym & Workout Tracker`, `Savings Goal Tracker`, `Habit & Routine Tracker`)
- [ ] **PROD-02**: Create `.csv` exports, Google Sheets view-only source + `/copy` links, `.pdf` usage guides, and high-resolution spreadsheet preview images for all 6 templates + Starter Bundle
- [ ] **PROD-03**: Provide 1 free sample template / CSV download for lead capture & marketing preview

### Cart, Checkout & Payments

- [ ] **CART-01** (`FR-05`, `FR-06`): Persistent shopping cart (add, remove, quantity update where applicable, USD subtotal calculation) across page navigation
- [ ] **CART-02** (`FR-16`): Apply coupon codes in Cart/Checkout and calculate discounted payable total
- [ ] **PAY-01** (`FR-07`, `FR-08`): Customer checkout collecting name, email, billing country (US, UK, CA, AU, IN, international), and eligible international payment gateway (Stripe / PayPal / India-supported gateway)
- [ ] **PAY-02** (`FR-09`, Critical): Server-side payment verification via gateway response and signed webhook validation before creating paid orders
- [ ] **PAY-03** (`FR-18`): Issue refunds through the payment provider from Admin order management

### Digital Delivery & Emails

- [ ] **DLV-01** (`FR-10`, `FR-17`, Critical): Store paid files in private storage (Supabase Storage / S3) and generate expiring signed download URLs only for verified purchases
- [ ] **DLV-02** (`FR-12`): Customer `Payment Success` and `My Downloads` pages showing order receipt and active download links (`.xlsx`, `.csv`, `.pdf`, Google Sheets copy link)
- [ ] **DLV-03** (`FR-14`): Automated transactional confirmation emails (via Resend) with receipt & secure download access, plus Admin ability to resend emails

### Accounts & Admin Dashboard

- [ ] **ACCT-01** (`FR-11`, `FR-12`): Customer registration, login, password reset, profile updates, and order/download history (plus guest checkout email delivery)
- [ ] **ADM-01** (`FR-13`): Admin product management (add, edit, delete/archive, pricing, category, upload private files & previews, publish/unpublish) with strict admin-only access control
- [ ] **ADM-02** (`FR-12`, `FR-18`): Admin order management (view orders, payment status, customer details, download history, refunds, resend emails) and coupon CRUD
- [ ] **ADM-03** (`FR-15`): Admin analytics dashboard (total revenue, total orders, total customers, best-selling products, daily/monthly revenue, AOV, conversion rate, acquisition sources)

### Security, Compliance & Launch

- [ ] **SEC-01**: HTTPS everywhere, hashed passwords, rate limiting on sensitive endpoints, SQLi/XSS protections, regular DB backups, zero exposed customer PII
- [ ] **LAUNCH-01**: SEO metadata, Google Analytics, Sentry error monitoring, legal & India export-of-services GST/RBI/FEMA compliance verification, and end-to-end 13-point MVP checklist sign-off

## v2 Requirements (Deferred per PRD §26)

- **V2-01**: Subscription-based premium template library
- **V2-02**: AI-assisted spreadsheet customization
- **V2-03**: Affiliate marketing & customer reviews/ratings expansion
- **V2-04**: Additional templates (inventory management, student assignment, employee attendance, project management)

## Out of Scope

| Feature | Reason |
|---------|--------|
| Client-side payment redirect fulfillment | Critical security risk — paid downloads must only unlock after server-side verification (`FR-09`) |
| Public `public/` folder storage for paid `.xlsx`/`.pdf` files | Critical security risk — bypasses purchase verification (`FR-17`) |
| Recurring subscriptions in v1 | PRD §1 & §23 specify one-time digital product sales for v1.0 |

## Traceability

| Requirement | Phase | Status |
|-------------|-------|--------|
| CAT-01, CAT-02, CAT-03, CAT-04, UX-01, UX-02 | Phase 1 | Pending |
| PROD-01, PROD-02, PROD-03 | Phase 2 | Pending |
| CART-01, CART-02, PAY-01, PAY-02, DLV-01, DLV-02, DLV-03 | Phase 3 | Pending |
| ACCT-01, ADM-01, ADM-02, ADM-03, PAY-03 | Phase 4 | Pending |
| SEC-01, LAUNCH-01 | Phase 5 | Pending |

**Coverage:**
- v1 requirements: 22 total
- Mapped to phases: 22
- Unmapped: 0

---
*Requirements defined: 2026-11-27*
*Last updated: 2026-11-27 after PRD ingestion*
