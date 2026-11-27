---
phase: "1"
slug: "website-foundation"
status: draft
shadcn_initialized: false
preset: none
created: "2026-11-27"
---

# Phase 1 — UI Design Contract

> Visual and interaction contract for SheetCraft Storefront Foundation, aligned with `design-system/sheetcraft/MASTER.md` and `docs/prd/PRD-sheetcraft.md` (§6–10, §16, §21).

---

## Design System

| Property | Value |
|----------|-------|
| Tool | shadcn/ui + Tailwind CSS v4 (planned for `01-01`) |
| Preset | SheetCraft Brand Palette (`#243B2C`, `#C8F36A`, `#F5F5EF`, `#E5ECD9`) |
| Component library | Radix UI primitives (via shadcn/ui) |
| Icon library | `lucide-react` |
| Font | `Plus Jakarta Sans` (display/body) + `JetBrains Mono` (tabular prices, cell coords, coupons) |

---

## Spacing Scale

| Token | Value | Usage |
|-------|-------|-------|
| xs | 4px | Badge gaps, spreadsheet cell inner padding |
| sm | 8px | Icon gaps, compatibility pill spacing |
| md | 16px | Form fields, card body spacing |
| lg | 24px | Product card padding, grid gutters |
| xl | 32px | Subsection separation |
| 2xl | 48px | Major section breaks |
| 3xl | 72px | Hero vertical breathing room |

---

## Typography

| Role | Size | Weight | Line Height |
|------|------|--------|-------------|
| Body | 16px | 400 | 1.6 |
| Label / Meta | 13px | 500 | 1.4 |
| Heading (H2/H3) | 24px–36px | 700 | 1.2 |
| Display (Hero H1) | 44px–56px | 700 | 1.08 |
| Tabular Data / Price | 14px–20px (`JetBrains Mono`) | 600 | 1.3 |

---

## Color

| Role | Value | Usage |
|------|-------|-------|
| Dominant (60%) | `#F5F5EF` (Off White) | Page canvas and open reading surfaces |
| Secondary (30%) | `#FFFFFF` & `#E5ECD9` (Soft Sage) | Product cards, category panels, preview headers, `#CFD9C4` 1px grid borders |
| Brand Dark | `#243B2C` (Forest Green) | Primary typography, navigation brand mark, trust/footer bands |
| Accent (10%) | `#C8F36A` (Lime Green) | Primary CTAs (*Find Your Template*, *Add to Cart*, *Continue to Checkout*), bundle highlight badge — always paired with `#243B2C` text |
| Destructive | `#B91C1C` | Inline validation errors, remove-item actions |

Accent reserved for: Primary conversion CTAs, active cart count pill, and the `$29` Starter Bundle savings badge — never for body text or decorative noise.

---

## Copywriting Contract

| Element | Copy |
|---------|------|
| Hero Headline | Less time formatting. More time doing. |
| Hero Subcopy | Beautiful, practical Excel and Google Sheets templates that turn everyday busywork into a few simple clicks. |
| Primary CTA | Find Your Template |
| Secondary CTA | See How It Works |
| Empty Catalog Search | No templates match your search — clear filters or browse all 7 templates. |
| Empty Cart Heading | Your cart is empty |
| Empty Cart Body | Explore ready-to-use Excel and Google Sheets templates starting at $6, or save with the $29 Starter Bundle. |
| Form Error State | Check the highlighted field and fix the format before continuing. |
| Remove Cart Item | Remove template from cart |

---

## UI Considerations

Applicable state considerations resolved: 5 covered, 0 unresolved.

| Category | Element(s) | Status | Resolution / Reason |
|----------|------------|--------|---------------------|
| empty | Shop search & Cart drawer | ✅ covered | Empty search renders clear-filter action; empty cart renders Empty Cart copy + Browse Shop CTA |
| populated | Catalog grid & Bundle card | ✅ covered | All 6 individual templates ($6–$12) and $29 Starter Bundle render with compatibility badges and tabular USD prices |
| interactive | Product Detail spreadsheet preview | ✅ covered | Interactive tab/preview table per product showing live formulas/calculations before purchase |
| validation | Cart coupons & Checkout/Contact forms | ✅ covered | Inline `role="alert"` validation errors and clear USD subtotal/discount/total breakdown |
| responsive | Navigation, Shop grid, Cart drawer | ✅ covered | Mobile hamburger/sheet nav, responsive 1/2/3-col grid verified at `375px`, `768px`, `1024px`, `1440px` |
