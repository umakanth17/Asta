# Product Requirements Document (PRD)
## SheetCraft — Excel & Google Sheets Templates

- **Version:** 1.0
- **Product Name:** SheetCraft
- **Website:** https://sheetcraft-excel.hatchable.site
- **Business Model:** One-time digital product sales
- **Target Markets:** United States, United Kingdom, Canada, Australia, India, and international markets

---

## 1. Product Overview

SheetCraft is an international e-commerce website that sells ready-to-use Excel and Google Sheets templates.
The platform helps individuals, students, freelancers, fitness enthusiasts, and small businesses organise their daily activities using professionally designed spreadsheets.
Customers can browse templates, view product details, purchase digital products, and download files.
The website aims to make spreadsheet management simple, affordable, and accessible worldwide.

## 2. Problem Statement

Many people use Excel and Google Sheets for budgeting, business management, fitness tracking, and productivity. However, creating spreadsheets from scratch can be difficult and time-consuming.

Common problems include:
- Lack of spreadsheet knowledge
- Difficulty creating formulas and calculations
- Poor data organisation
- Time wasted designing spreadsheet layouts
- Difficulty tracking progress and performance
- Lack of ready-made professional templates

**Proposed solution:** SheetCraft provides ready-made, easy-to-use spreadsheet templates that customers can download and customise according to their needs.

## 3. Business Objectives

- Build an international digital-products store.
- Sell Excel and Google Sheets templates.
- Provide affordable and beginner-friendly products.
- Automate digital product delivery after payment.
- Generate revenue through one-time purchases.
- Build a recognisable spreadsheet-template brand.
- Expand the product catalogue over time.

## 4. Target Audience

| Audience | Requirements |
|----------|--------------|
| Students | Study planners, assignment trackers |
| Employees | Personal finance and productivity |
| Freelancers | Income and expense management |
| Small businesses | Invoices and financial tracking |
| Fitness enthusiasts | Workout and habit trackers |
| Personal users | Budgeting and savings |

- **Target age group:** 18–45 years
- **Target markets:** United States, United Kingdom, Canada, Australia, India, and other international markets

## 5. Product Catalogue

Initial launch catalogue: 6 individual products and 1 bundle (proposed launch prices in USD).

1. **Monthly Budget Planner** — **$9**
   - Monthly income tracking, expense categories, budget versus actual calculations, savings summary
2. **Business Finance Kit** — **$12**
   - Invoice register, income tracking, expense management, cash-flow summary
3. **Weekly Task & Goal Planner** — **$8**
   - Weekly priorities, task status, due dates, goal tracking
4. **Gym & Workout Tracker** — **$9**
   - Exercise tracking, sets and repetitions, weight progression, weekly workout summary
5. **Savings Goal Tracker** — **$6**
   - Savings targets, monthly contributions, progress percentage, goal completion tracking
6. **Habit & Routine Tracker** — **$7**
   - Daily habit tracking, monthly completion view, routine monitoring, consistency tracking
7. **SheetCraft Starter Bundle** — **$29**
   - All six templates, one combined purchase, better value than individual purchases

## 6. Website Structure

| Page | Purpose |
|------|---------|
| Home | Introduce the brand and featured templates |
| Shop | Display all available templates |
| Product Details | Show product information and previews |
| About Us | Explain the SheetCraft brand |
| FAQ | Answer common customer questions |
| Contact | Provide customer support |
| Cart | Manage selected products |
| Checkout | Collect payment and customer information |
| Payment Success | Confirm successful purchases |
| My Downloads | Allow customers to access purchases |
| Privacy Policy | Explain data handling |
| Terms & Conditions | Define website usage |
| Refund Policy | Explain refund conditions |

## 7. Homepage Requirements

- **7.1 Navigation bar:** SheetCraft logo, Home, Templates, About, FAQ, Contact, Shopping cart icon
- **7.2 Hero section:**
  - Main heading: *Less time formatting. More time doing.*
  - Description: *"Beautiful, practical Excel and Google Sheets templates that turn everyday busywork into a few simple clicks."*
  - Buttons: *Find Your Template*, *See How It Works*
- **7.3 Featured templates:** Product image, product name, short description, price, *Explore Template* button
- **7.4 Categories:** Personal Finance, Business, Productivity, Fitness & Habits
- **7.5 Why SheetCraft?:** Ready to use, beginner-friendly, professional designs, compatible spreadsheet formats, one-time payment
- **7.6 How it works:** Choose your template → Purchase and download → Open in Excel or Google Sheets → Customise and start using it
- **7.7 FAQ and footer:** Common questions, support details, legal links, social media links

## 8. Shop Page Requirements

- Display product cards, filter by category, sort by price, search by product name, display prices in USD, view product details, add products to cart
- Each card contains: product image, product name, price, short description, compatibility info, *View Details* button

## 9. Product Details Page

- Product title, product images, product description, key features, spreadsheet preview, Excel compatibility, Google Sheets compatibility, instructions for use, price, *Add to Cart* button

## 10. Shopping Cart

- Add products, remove products, change quantities where applicable, view prices, calculate subtotal, apply coupon codes, view final payable amount, continue to checkout
- Persist selected products across navigation

## 11. Checkout & Payment

- Required fields: Customer name, email address, billing country, provider-required billing details
- Payment methods: Stripe (subject to eligibility), PayPal (subject to eligibility), India-supported international payment gateway
- Payment flow: Select template → Add to cart → Checkout → Enter details → Payment gateway → **Server-side payment verification (webhook / trusted gateway response)** → Create order → Generate secure download link → Send confirmation email
- **Critical rule:** Never deliver a paid product solely on client-side success redirect.

## 12. Digital Product Delivery

- Confirmation email, order saved in database, secure expiring download link, My Downloads portal
- Supported formats: `.xlsx` (Excel), `.csv` (basic data), Google Sheets link (view-only source + make-a-copy link), `.pdf` (instructions & user guide)
- Private storage only; no publicly accessible paid asset folders

## 13. User Account Module

- Register, log in, reset passwords, view previous orders, view purchased products, download purchased templates, update account info
- Guest checkout supported with downloads delivered to verified email

## 14. Admin Dashboard

- **Overview:** Total revenue, total orders, total customers, best-selling products, recent orders, monthly revenue
- **Product management:** Add/edit/delete/archive products, change prices, upload spreadsheet files, add previews, manage categories, publish/unpublish
- **Order management:** View orders, payment status, customer details, download history, issue refunds via provider, resend confirmation emails
- **Analytics:** Daily sales, monthly revenue, product performance, conversion rate, average order value, acquisition sources

## 15. Functional Requirements

| ID | Requirement | Priority |
|----|-------------|----------|
| FR-01 | Display products | High |
| FR-02 | Search products | Medium |
| FR-03 | Filter categories | High |
| FR-04 | View product details | High |
| FR-05 | Add to cart | High |
| FR-06 | Remove from cart | High |
| FR-07 | Checkout | High |
| FR-08 | Payment integration | High |
| FR-09 | Server-side payment verification | Critical |
| FR-10 | Automatic digital delivery | High |
| FR-11 | Customer accounts | Medium |
| FR-12 | Order history | High |
| FR-13 | Admin product management | High |
| FR-14 | Email notifications | High |
| FR-15 | Sales analytics | Medium |
| FR-16 | Coupon management | Medium |
| FR-17 | Secure downloads | Critical |
| FR-18 | Refund management | High |

## 16. UI/UX Requirements

- Premium, minimal, modern design
- **Brand colour palette:**
  - Forest Green: `#243B2C`
  - Lime Green: `#C8F36A`
  - Off White: `#F5F5EF`
  - Soft Sage: `#E5ECD9`
- Responsive desktop & mobile, simple navigation, clear typography, consistent product cards, high-quality spreadsheet previews, simple checkout, accessible buttons & forms, fast loading

## 17. Technical Architecture

- **Frontend:** HTML, CSS, JavaScript or React
- **Backend:** FastAPI or Next.js server
- **Database:** PostgreSQL
- **Authentication:** Supabase Auth
- **Payments:** Stripe or eligible alternative
- **File storage:** Supabase Storage / S3
- **Email:** Resend
- **Hosting:** Hatchable / Vercel
- **Analytics:** Google Analytics
- **Error monitoring:** Sentry

## 18. Database Design

Tables: `Users`, `Products`, `Product_Files`, `Carts`, `Cart_Items`, `Orders`, `Order_Items`, `Payments`, `Downloads`, `Coupons`, `Reviews`.

## 19. International Business & Compliance

- Primary display currency: USD; clear checkout currency; US, UK, Canada, Australia, India, international
- Taxes displayed where applicable, invoices/receipts, privacy/refund/digital-product policies
- India-operated export-of-services GST, payment settlement, and RBI/FEMA review prior to live international payments

## 20. Security Requirements

HTTPS everywhere, secure auth & password hashing, admin-only dashboard, server-side payment verification, webhook signature validation, private file storage, expiring download URLs, rate limiting, DB backups, SQLi/XSS protection, no public customer PII.

## 21. Non-Functional Requirements

- Performance: main pages load `< 3s`
- Availability: `99.9%` monthly uptime target
- Accessibility: WCAG 2.2 AA target
- SEO, mobile responsiveness, current major browsers

## 24. Development Roadmap (from PRD)

1. **Phase 1 — Website foundation:** Homepage, product catalogue, product details, category filters, responsive design
2. **Phase 2 — Digital products:** Six actual spreadsheet templates, Excel versions, Google Sheets versions, PDF instructions, preview images
3. **Phase 3 — E-commerce functionality:** Shopping cart, checkout, payment gateway, order management, secure downloads
4. **Phase 4 — Admin and customer features:** Admin dashboard, customer accounts, order history, email notifications, analytics
5. **Phase 5 — Launch:** Test payment flows, test product downloads, legal policies, SEO, public launch, marketing

## 27. Current Website Status (Baseline Context)

- **Built (reference deployment):** Homepage, product catalogue, category filters, product detail pop-ups, sample CSV downloads
- **Pending:** Actual paid Excel templates, actual Google Sheets products, shopping cart, payment integration, automatic delivery, admin dashboard, public visibility

## 28. MVP Acceptance Criteria (13-item checklist)

Website publicly accessible; all 6 templates created; Excel & Google Sheets formats tested; product pages & previews accurate; category filters & search work; cart calculates prices accurately; test payment succeeds; backend verifies payment before download access; confirmation email sent; purchased files download securely; admin manages products & orders; privacy/terms/refund policies published; mobile & desktop layouts tested.
