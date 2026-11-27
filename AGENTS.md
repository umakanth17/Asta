# SheetCraft — Project Instructions

This project uses **GSD Core** (`.planning/`) and **UI/UX Pro Max** (`design-system/sheetcraft/MASTER.md`).

## Source of Truth
- **PRD:** `docs/prd/PRD-sheetcraft.md`
- **Design System:** `design-system/sheetcraft/MASTER.md` (and page overrides in `design-system/sheetcraft/pages/`)
- **Roadmap & State:** `.planning/ROADMAP.md`, `.planning/REQUIREMENTS.md`, `.planning/STATE.md`

## Core Engineering & Security Rules
- **Brand Palette:** Forest Green `#243B2C`, Lime Green `#C8F36A`, Off White `#F5F5EF`, Soft Sage `#E5ECD9`. Never place white or light text on `#C8F36A` or `#E5ECD9`; pair `#243B2C` ink on those surfaces.
- **No Client-Only Fulfillment:** Never grant download access from a client-side payment redirect. All paid downloads require server-side gateway/webhook verification, private file storage, and expiring signed URLs.
- **Accessibility:** Target WCAG 2.2 AA (`>= 4.5:1` contrast, keyboard navigation, visible focus rings, `role="alert"` validation, `prefers-reduced-motion`).
- **Spreadsheet Formats:** Every template supports `.xlsx` (Excel), `.csv`, Google Sheets (view-only source + make-a-copy URL), and `.pdf` usage guide.
