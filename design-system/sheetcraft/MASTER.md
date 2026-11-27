# Design System Master File — SheetCraft

> **LOGIC:** When building a specific page, first check `design-system/sheetcraft/pages/[page-name].md`.
> If that file exists, its rules **override** this Master file.
> If not, strictly follow the rules below.

---

**Project:** SheetCraft — Excel & Google Sheets Templates
**Generated:** 2026-11-27 (ui-ux-pro-max + PRD §16 Brand Palette Alignment)
**Category:** Digital Products / Spreadsheet E-Commerce

---

## Global Rules

### Brand Color Palette (PRD §16 + WCAG 2.2 AA Contrast Verified)

| Role | Hex | CSS Variable | Contrast Pairing / Usage |
|------|-----|--------------|--------------------------|
| Primary (Forest Green) | `#243B2C` | `--color-primary` | Brand headings, primary surfaces, dark hero/footer sections |
| On Primary | `#F5F5EF` | `--color-on-primary` | Text/icons on Forest Green (~11.8:1 contrast) |
| Accent / CTA (Lime Green) | `#C8F36A` | `--color-accent` | Primary CTA buttons, highlight badges, active indicators |
| On Accent / CTA | `#243B2C` | `--color-on-accent` | Text/icons on Lime Green (~9.5:1 contrast — never use white text on `#C8F36A`) |
| Background (Off White) | `#F5F5EF` | `--color-background` | Main page canvas |
| Foreground | `#243B2C` | `--color-foreground` | Primary body & heading ink (~11.8:1 on `#F5F5EF`) |
| Secondary Surface (Soft Sage) | `#E5ECD9` | `--color-secondary` | Category chips, callout panels, spreadsheet preview frames |
| On Secondary | `#243B2C` | `--color-on-secondary` | Text on Soft Sage (~9.9:1 contrast) |
| Card | `#FFFFFF` | `--color-card` | Elevated product cards, checkout summary, modals |
| Card Foreground | `#243B2C` | `--color-card-foreground` | Card text |
| Muted | `#ECEEE6` | `--color-muted` | Subtle dividers, table row striping |
| Muted Foreground | `#4A5D50` | `--color-muted-foreground` | Secondary metadata, helper captions (~6.2:1 on `#F5F5EF`) |
| Border | `#CFD9C4` | `--color-border` | Crisp 1px spreadsheet-grid inspired borders |
| Destructive | `#B91C1C` | `--color-destructive` | Validation errors, remove actions |
| On Destructive | `#FFFFFF` | `--color-on-destructive` | Error button text |
| Ring | `#243B2C` | `--color-ring` | Visible 2px keyboard focus ring |

> **Accessibility Guardrail:** Never render `#C8F36A` (Lime Green) as small text on `#F5F5EF` or `#FFFFFF` (low contrast). Always pair `#C8F36A` as a fill behind `#243B2C` text, or on `#243B2C` dark backgrounds as large display accents/badges.

---

### Typography

Derived from `ui-ux-pro-max` (`--domain typography`: *Friendly SaaS* + monospace tabular figures for spreadsheet pricing/data):

- **Heading & Body Font:** `Plus Jakarta Sans` (weights `400, 500, 600, 700`)
- **Tabular / Spreadsheet Data Font:** `JetBrains Mono` (weights `400, 500, 600`) — prices (`$9`, `$29`), cell coordinates, formulas, discount codes
- **CSS Import:**
```css
@import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');
```
- **Numeric rule:** Always apply `font-variant-numeric: tabular-nums` on prices, cart subtotals, discounts, and spreadsheet preview tables.

---

### Spacing & Radius Tokens

| Token | Value | Usage |
|-------|-------|-------|
| `--space-xs` | `4px` / `0.25rem` | Tight grid cell padding, badge gaps |
| `--space-sm` | `8px` / `0.5rem` | Icon-to-label gaps, compact controls |
| `--space-md` | `16px` / `1rem` | Card inner spacing, form field gaps |
| `--space-lg` | `24px` / `1.5rem` | Card padding, grid gutters |
| `--space-xl` | `32px` / `2rem` | Component group separation |
| `--space-2xl` | `48px` / `3rem` | Section spacing |
| `--space-3xl` | `72px` / `4.5rem` | Hero vertical breathing room |
| `--radius-sm` | `6px` | Badges, spreadsheet cells, inputs |
| `--radius-md` | `10px` | Buttons, secondary containers |
| `--radius-lg` | `16px` | Product cards, preview frames |

---

### Shadow Depths (Minimal & Crisp)

| Level | Value | Usage |
|-------|-------|-------|
| `--shadow-sm` | `0 1px 2px rgba(36, 59, 44, 0.06)` | Subtle card elevation |
| `--shadow-md` | `0 6px 16px rgba(36, 59, 44, 0.08)` | Hover states, dropdowns |
| `--shadow-lg` | `0 16px 32px rgba(36, 59, 44, 0.12)` | Cart drawer, product preview modals |

---

## Component Specs

- **Primary CTA Button:** Background `#C8F36A`, text `#243B2C`, `font-weight: 600`, `border-radius: 10px`, `min-height: 44px`, hover shifts to `#B8EA50`, visible focus ring `2px solid #243B2C` with `2px` offset.
- **Secondary Button:** Transparent or `#E5ECD9` background, `1px solid #243B2C`, text `#243B2C`, `min-height: 44px`.
- **Product Card:** `#FFFFFF` surface, `1px solid #CFD9C4` border, crisp 16:10 spreadsheet preview frame, compatibility pills (`Excel .xlsx` + `Google Sheets`), category label, tabular USD price, and both *View Details* + *Add to Cart* actions without layout shift on hover (`150–250ms` border/shadow transition).
- **Spreadsheet Preview Component:** Interactive crisp grid preview using `#E5ECD9` header bands, `#243B2C` active cell border, and `tabular-nums` alignment so shoppers see real formula/layout quality before buying.
- **Checkout & Forms:** Explicit `<label>` elements, `role="alert"` / `aria-live="polite"` inline validation errors, unambiguous USD total breakdown, and visible lock/security assurance.

---

## Style & Pattern Guidelines

- **Aesthetic:** Premium, minimal, modern editorial storefront with subtle spreadsheet-grid geometry (`1px` crisp borders in `#CFD9C4`, generous `#F5F5EF` negative space, `#243B2C` + `#C8F36A` high-contrast CTAs).
- **Conversion Pattern:** Value-first hero ("Less time formatting. More time doing.") → Interactive template preview / featured catalog → Category discovery (`Personal Finance`, `Business`, `Productivity`, `Fitness & Habits`) → Why SheetCraft & 4-step workflow → Starter Bundle upsell (`$29` vs `$51` individual total) → FAQ & Trust footer.
- **Stack Guidance (Next.js + shadcn/ui + Tailwind):**
  - Use `next/image` with explicit dimensions/aspect ratios (never raw `<img>` for template previews).
  - Use compound `shadcn/ui` primitives (`Card`, `Dialog`, `Sheet`, `Badge`, `Tabs`, `Input`) imported individually per component file.
  - Use Server Actions / Route Handlers for mutations and never trust client redirects for paid download fulfillment.

---

## Anti-Patterns & Pre-Delivery Checklist

- ❌ No emojis as UI icons (use `lucide-react` SVG icons consistently)
- ❌ No white text on `#C8F36A` Lime Green or `#E5ECD9` Soft Sage
- ❌ No layout-shifting `scale()` hover transforms on cards
- ❌ No paid product delivery without server-verified payment
- [ ] Minimum 4.5:1 contrast ratio across all text/surfaces
- [ ] Keyboard navigable with visible focus rings and `prefers-reduced-motion` support
- [ ] `cursor-pointer` on all interactive controls and `min-h-[44px]` touch targets on mobile
- [ ] Responsive verified at `375px`, `768px`, `1024px`, `1440px` without horizontal overflow
