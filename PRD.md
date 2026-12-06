# Product Requirements Document (PRD): Commercial UI/UX Design Kit

**Product Name:** Finly — Personal, Freelance & Micro-Business Finance UI Kit

**Version:** `1.0.0`

**Master Source File:** `Finly_Finance_UI_Kit.figcraft`

**Brand Identity:** Finly — Strict 2-Color Minimalist System (**Color 1:** Architectural Alabaster & Deep Slate `#EFF2EF` / `#18201D` + **Color 2:** Calm Eucalyptus Sage `#3D6B58` / `#8BB8A5`)

**Aesthetic Direction:** Ultra-Transparent Liquid Glass & Calm Minimalist Bento — 2-Color Duotone Palette, Sculptural Full-Rounded Cards (`28px–32px`), Full-Pill Controls (`9999px`), Glassmorphic 3D Accessories & Generous Whitespace

**Document Owner:** Lead UX/UI Product Designer

**Supported Viewports:** Desktop Web (`1440px`), Tablet (`768px`), Mobile App (`375px`)

**Theme Architecture:** 1-Click Design Variables (`Primitives`, `Semantic`, `Spacing & Radii`) & Glass Effect Styles — Adaptive 2-Color Liquid Glass Light Mode & Dark Mode

**Frontend Tech Stack:** React, React Router, TypeScript, Tailwind CSS, Vite, Motion, Biome, Vitest _(Frontend Only)_

**Scope:** Brand Identity & 3D Iconography Specs, End-to-End UX Architecture, Authentication & Onboarding Flows, Liquid Glass Bento Dashboard & Executive Analytics User Flows, 2-Color Atomic UI Design System, Live File Architecture, Frontend Tech Stack, Project Folder Architecture & Vitest Unit Testing

---

## 1. Executive Summary

### 1.1 Product Vision

**Finly** is a commercial, production-ready financial management UI Kit designed to simplify **income tracking**, **expense logging**, **client invoicing**, and **executive cashflow analysis**. Finly pairs **ultra-transparent liquid glass materiality** (`34%–52%` translucent surfaces with `36px–40px` background blur), **sculptural bento geometry**, and **24 bespoke 3D liquid glass icon accessories** with a **strict 2-color minimalist palette**—offering **Freelancers**, **Micro-Businesses (UMKM)**, and **Everyday Individuals** an uncluttered, serene cashflow workspace free from chromatic noise.

### 1.2 Brand Identity, Logo & 3D Glass Iconography

Finly's brand mark and 3D accessory suite exemplify the product's strict 2-color philosophy—combining **Calm Eucalyptus Sage** (`#8BB8A5` / `#3D6B58`) and **Architectural Alabaster / Deep Forest Slate** (`#EFF2EF` / `#18201D`).

- **Official Brand Mark (Master Vector SVG — $40 \times 40\text{px}$):**

```svg
<svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect width="40" height="40" rx="12" fill="#8BB8A5" />
<rect x="0.5" y="0.5" width="39" height="39" rx="11.5" stroke="white" stroke-opacity="0.301961" />
<path d="M12 10H28V14.7059H17.7143V18.2353H25.7143V22.9412H17.7143V30H12V10ZM22.2857 24.1176H28V30H22.2857V24.1176Z" fill="#18201D" />
</svg>
```

- **Logo Anatomy & Master Variants (`02_Brand_&_Icons`):**
  - **Container Badge:** $40 \times 40\text{px}$ rounded square (`rx="12"`) filled with **Calm Sage Mist (`#8BB8A5`)** and framed by a $1\text{px}$ translucent specular rim (`rgba(255, 255, 255, 0.30)`).
  - **Monogram Glyph:** Custom geometric **"F."** in **Deep Forest Slate (`#18201D`)** with a grounded terminal block symbolizing ledger clarity.
  - **Master Components:** `Brand / Logo Mark / 40px`, `Brand / Logo Mark / 36px` (Tablet rail), `Brand / Logo Mark / 32px` (Mobile bar), and `Brand / Logo Lockup / Horizontal` (_Plus Jakarta Sans SemiBold_, `20px`, `-0.03em` tracking).

- **24 Master 3D Liquid Glass Accessories (`02_Brand_&_Icons` — `64×64px` Components):**
  - **Finance & Vaults:** `Icon 3D / Glass Wallet`, `Coin Stack`, `Credit Card`, `Piggy Vault`, `Safe Vault`, `Profit Pouch`, `Tax Tag`.
  - **Invoicing & Documents:** `Paid Invoice`, `Wave Receipt`, `Overdue Invoice`, `Digital Contract`, `Attachment Folder`, `Approved Stamp`, `Sent Envelope`, `Export PDF Badge`.
  - **Analytics, Workspaces & Security:** `Bar Chart`, `Trend Ribbon`, `Savings Target`, `UMKM Storefront`, `Remote Laptop`, `Security Shield`, `Client Profile`, `Settings Gear`, `Growth Rocket`.

### 1.3 Core Aesthetic Philosophy: _"Ultra-Transparent 2-Color Liquid Glass"_

1. **Strict 2-Color Minimalist Discipline:** Every UI container, status badge, input outline, and chart is built exclusively from **Color 1 (Architectural Alabaster & Deep Slate)** and **Color 2 (Calm Eucalyptus Sage)**. Zero saturated reds, oranges, blues, or purples appear in the product UI.
2. **Airy Ultra-Transparent Glass Materiality:** Glass surfaces run at `34%–52%` fill opacity (`bg/glass-surface`: `45.9%` Light / `42.0%` Dark; `bg/glass-elevated`: `52.2%` Light / `47.8%` Dark; `bg/glass-subtle`: `36.1%` Light / `34.1%` Dark) with `36px–40px` background blur and `1px` diagonal specular rim gradients over paired **Calm Sage** (`bg/canvas-glow`) and **Slate** (`bg/canvas-glow-slate`) ambient light diffusion orbs.
3. **Sculptural Bento & Full-Pill Geometry:** Bento cards use `28px–32px` rounded corners; all buttons, search bars, segmented controls, filter chips, sidebar active rows, trust badges, and mobile docks use `9999px` full-pill geometry; tabular typography (`tnum`) remains at `100%` contrast opacity for WCAG 2.1 AA legibility.
4. **Non-Color Semantics:** Income vs. Expense, invoice health, and validation errors rely on tonal contrast, `+` / `-` signs, directional arrows, diagonal hatch fills, explicit helper text, and calibrated hairline vs. `1.5px` borders.

---

## 2. Dual-Layer Target Audience

### 2.1 End-User Personas (Product UX)

| Persona                            | Context & Behavior                                                                                           | Core Pain Points                                                       | Finly UX/UI Design Solution                                                                                                                              |
| ---------------------------------- | ------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **1. Independent Freelancer**      | Manages project retainers, SaaS subscriptions, VAT set-asides, and client billing across desktop and mobile. | Chasing overdue invoices; disorganized tax prep; slow A4 formatting.   | Split-screen live A4 Invoice Builder; `Auto-Reserve 11% VAT Vault`; 2-color full-pill status badges (_Paid_, _Pending_, _Overdue_); one-click reminders. |
| **2. Micro-Business / UMKM Owner** | High-frequency daily transactions; relies on tablet or phone on the move.                                    | Mixing personal and business cashflow; paper receipts; cramped charts. | Full-pill `Workspace Switcher` (_Personal_, _Freelancer_, _Business_); one-handed `32px` frosted mobile bottom sheet; OCR receipt scan dropzone.         |
| **3. General Individual**          | Tracks salary, rent/bills, and monthly spending without spreadsheet fatigue.                                 | Dropping complex finance apps due to tedious entry and noisy visuals.  | Role setup tailoring; clean 2-color category cards; calm Alabaster Light & Obsidian Slate Dark Glass modes.                                              |

### 2.2 Buyer Personas (Design System UX)

- **Product Designers & Studios:** Variable-driven library (`122` total master library assets: `111` Components and `11` Component Sets / Variant Groups across `Auto Layout`, `77` Live Variables, and `Effect Styles`) enabling instant Light/Dark mode and layout swaps across all `100` app & auth screens.
- **Frontend Developers:** Clean token naming with exact CSS/SwiftUI-ready RGBA alphas, `36px`/`40px` backdrop blur values, single-line concentric `inside` input outlines (`clip: false` with zero clipped halo artifacts), and complete Light/Dark edge states.

---

## 3. Information Architecture & Adaptive Navigation

### 3.1 Gatekeeper & Primary Sitemap

- **Gatekeeper Flow (Authentication & Onboarding):**
  - `01 Sign In` $\rightarrow$ `04 Forgot & Reset Password`
  - `02 Sign Up & Strength Meter` $\rightarrow$ `03 6-Digit OTP Verification` $\rightarrow$ `05 Workspace Role & Currency Setup`
- **Authenticated App Destinations (5 Core Modules):**
  1. **Dashboard (Overview):** Financial pulse, 3D-accessorized `Net Cashflow` + KPI tiles (`$48,920.50`, `+$14,820.00`, `$8,650.00`), 12-month `Cashflow Overview`, `Expense Breakdown` heatmap grid, `Recent Transactions`, and `Open Invoices`.
  2. **Transactions:** Searchable, filterable ledger with 3D summary metrics, full-pill filter bar, tabular amounts, pagination, and `Quick Entry` slide-over drawer / mobile bottom sheet.
  3. **Invoices & Clients:** Full invoice pipeline (`All`, `Paid`, `Pending`, `Overdue`, `Draft`), `Invoice Builder` (interactive split-screen editor with live invoice preview), and `Client & Category Directory`.
  4. **Analytics & Reports:** Dedicated `8:4` + 3-column bento layout distinct from the Overview Dashboard, anchored by `Finly Assistant` (`Q4 Summary`).
  5. **Settings & Workspaces:** Workspace/tax presets (`11% VAT`), currency selector (`USD $`, `IDR Rp`, `EUR €`, `GBP £`), `Appearance` (`Light` / `Dark`), `Passkey & Touch ID`, `Auto Currency Conversion`, and read-only bookkeeper invite.

### 3.2 Responsive Liquid Glass Navigation

- **Desktop ($\ge 1024\text{px}$, `1440px` artboards):** Floating **Liquid Glass Left Sidebar** (`256px` wide, `28px` radius, `Blur 36`, `Glass/Specular Rim`), housing the horizontal Finly lockup paired with the **`STARTER`** tier badge (`Badge / Starter Plan`), full-pill `+ New Entry` primary button (`Icon / Plus` at `strokeWeight: 2.0`, `brand/on-primary`, unified across all devices), `WORKSPACE` eyebrow, 4 primary navigation pills (`brand/glass-tint` active state) + hairline divider + `Settings`, the linked **`Card / Upgrade Pro` (`Variant=Sidebar`)** conversion card (`PRO` badge, `Growth Rocket` 3D icon, `Upgrade Now ↗` CTA), and user profile switcher pill (`Nadia Putri · Northstar Studio` with centered `Icon / ChevronDown`).
- **Tablet (`768px` artboards):** Floating **`80px` Liquid Glass Mini-Rail** featuring the `36px` Finly mark, circular `+` action button (`Icon / Plus` at `strokeWeight: 2.0`, `brand/on-primary`), centered icon indicators, and circular `NP` avatar footer (`Nav / Tablet Glass Rail`), paired with a `44×44` Notification Bell with Calm Sage unread indicator dot in the header.
- **Mobile (`375px` artboards):** Floating **Liquid Glass Bottom Pill Dock** (`335×64px`, `9999px` radius, `Blur 36`, luminous top highlight) with 4 navigation tabs flanking a centered circular (`9999px`) `+` FAB in `brand/primary` (`Nav / Mobile Glass Bottom Dock`, centered `Icon / Plus` at `strokeWeight: 2.0`, `brand/on-primary`), plus **`01B Notifications Sheet`** (`32px` top-rounded frosted bottom sheet).

---

## 4. Core User Flows & Screen Specifications

### 4.1 Authentication & Onboarding Suite (`05_Auth_&_Onboarding_All_Devices`)

30 screens total (`10 Desktop 1440×960`, `10 Tablet 768×1024`, `10 Mobile 375×812` across Light & Dark):

1. **Desktop Sign In (`01`) & Sign Up (`02`):**
   - **$45:55$ Split-Screen Architecture** over paired `Calm Sage` (`bg/canvas-glow`) and `Slate Depth` (`bg/canvas-glow-slate`) ambient orbs.
   - **Left Form Pane (`400px` max-width):** Finly lockup, editorial heading, calm subtitle, crisp frosted inputs (`Full Name`, `Work Email`, `Create Password` e.g. `Finly2026Sage` matching the 3/4 `Good · Add a symbol for Strong` state), `Control / Password Strength Meter`, full-pill primary CTA (`Continue to Verification →`), and `"Already have an account? Sign in"` footer.
   - **Right Showcase Bento (`772×896px`, `32px` radius):**
     - _Sign In:_ Showcase headline + `Net Cashflow` & `Paid Invoices` glass cards + invoice row preview.
     - _Sign Up:_ `"Studio & Freelancer Ready"` eyebrow pill, centered headline (`"Real-time cashflow, VAT reserves & client invoices."`), live `Chart / Cashflow Overview` capsule instance, 2-column 3D bento highlights (`Smart Tax Vault` + `Auto 11% VAT` and `Client Invoices` + `92% Settled`), and `"Email Verification · Custom Workspaces · Private & Secure"` trust pill.
2. **Tablet Sign In (`01`) & Sign Up (`02` — `768×1024px`):**
   - Centered `480px` `Card / Elevated Glass Sign Up` (`32px` radius, `36px` padding, `Blur 36`) over dual Sage + Slate ambient glow orbs, including subtitle, `"Already have an account? Sign in"` footer, and floating `"Email Verification · Custom Workspaces"` trust pill below.
3. **Mobile Sign In (`01`) & Sign Up (`02` — `375×812px`):**
   - Sign Up wraps form controls inside `Card / Elevated Glass Sign Up Mobile` (`28px` radius, `24px/20px` padding, `bg/glass-elevated` + `Blur 36`) over dual ambient glow orbs, paired with a floating `"Protected with email verification"` pill below.
4. **6-Digit OTP Verification (`03`):** Centered frosted glass card displaying six $48 \times 56\text{px}$ `Input / OTP Cell` glass tiles (`16px` radius), active Calm Sage cell outline, masked email notice, countdown timer (`00:45`), and `Verify & Continue` pill CTA.
5. **Forgot & Reset Password (`04`):** Recovery email + New Password / Confirm Password fields with `Control / Password Strength Meter`.
6. **Workspace Role & Currency Setup (`05`):** 3-card interactive role selector (`Personal`, `Freelancer`, `Micro-Business`) paired with 3D icons, workspace name field (`Northstar Studio`), full-pill currency chips (`USD $`, `IDR Rp`, `EUR €`, `GBP £`), and `Launch Finly Workspace →` CTA.

### 4.2 Overview Dashboard (`01 Overview Dashboard` — Light & Dark)

Built on a `24px` bento grid with `28px` internal card padding (`Desktop 1440×1072`):

- **Top Row (Hero Vault + 2 KPI Bento Cards):**
  1. **Net Cashflow (Wide Hero Card):** `$48,920.50`, `Runway 8.4 mos · 68.4% net margin`, `+14.2% vs Oct` pill badge, `Accessory 3D / Safe Vault`, and split recessed well (`Inflow +$14,820` | `Outflow -$6,420`).
  2. **Total Income:** `$14,820.00`, `14 settled payments · +14.2% MoM`, `+14.2%` pill, `Accessory 3D / Coin Stack`.
  3. **Pending Invoices:** `$8,650.00`, `4 open invoices · $2,450 overdue`, `2 Overdue` outlined pill badge, `Accessory 3D / Overdue Invoice`.
- **Middle Row (`8:4` Analytical Bento Split):**
  - **`Chart / Cashflow Overview` (Master Component `675`):** Responsive **12-month capsule flow chart** (`Jan`–`Dec`, subtitle `12-month cashflow · Peak Oct 2026`) flanking a `$0` center baseline (`+$20k`, `+$10k`, `$0`, `-$10k`, `-$20k` gridlines), mirrored `8px`-radius Income & Expense capsules, frosted vertical highlight lane on `Oct` with solid Calm Sage Income bar (`+$14,820`) + diagonally hatched Slate Expense bar (`-$6,420`), and a floating `Oct 2026 Variance Glass Popover` (`+$8,400 Net`).
  - **`Chart / Expense Breakdown`:** `$6,420.00 Nov total` (`-4.8%` badge), segmented 2-color horizontal composition bar, and 4 category rows (`Studio & Operations $2,696 · 42%`, `Software & Cloud $1,669 · 26%`, `Contractors & Legal $1,220 · 19%`, `Travel & Client Meals $835 · 13%`) with 10-pip tonal dot intensity meters.
- **Bottom Row (`6:6` Feeds):** `Recent Transactions` (`Northstar Studio — Q4 Retainer +$4,800.00`, `Karya Coworking Space -$1,240.00`) and `Open Invoices` (`#FNL-2026-084 · Meridian Labs`, `#FNL-2026-083 · Serein Botanicals`).

- **Interactive Overlays & Conversion States (`01B`, `01C`, `01D`, `02B`, `06B`):**
  - **`Overlay / Notification Dropdown` (`01B` Desktop + Mobile Sheet):** Unread Calm Sage badge on header bell, filter tabs (`All | Payments | Alerts`), `Mark all read`, and itemized alerts.
  - **`Overlay / Upgrade Pro Modal` (`01C`):** `820px` frosted modal with Monthly / Yearly (`Save 20%`) cadence segmented pill, 3 tier comparison cards (`Starter $0`, `Finly Pro $19` with `Icon 3D / Growth Rocket`, `Studio Team $39`), `Esc` close pill, and 14-day trial lock trust bar. Also linked from `Card / Upgrade Pro` (`Variant=Sidebar` in sidebar & `Variant=Banner` in horizontal web/settings banner).
  - **`Overlay / Workspace Switcher Dropdown` (`01D`):** `304px` high-legibility popover (`bg/glass-popover`, `Blur 36`) switching between _Northstar Studio_ (active + Check), _Nadia Freelance_, _Personal Vault_, and `+ Create New Workspace`.
  - **`Overlay / Transaction Detail Drawer` (`02B`) & `Overlay / Client Detail Drawer` (`06B`):** `440px` (`Blur 40`) frosted slide-over inspectors with hero metric wells, linked PDF receipt (`Wave Receipt` 3D icon + download), ledger notes / recent invoices, and Edit/Delete or `+ New Invoice` actions.

### 4.3 Transactions & Quick Entry (`02`, `02B`, `03`)

- **Transactions (`02`):** Summary trio (`Total Inflow +$14,820.00`, `Total Outflow -$6,420.00`, `Tax & Receipt Vault 94% Verified`), top `Input / Search Pill` with `/` shortcut badge, filter chip row (`All (32)`, `+ Income (14)`, `- Expenses (18)`, `Bank Transfer`, `November 2026 ▾`), 7 crisp ledger rows (`64px+` breathing room, each `Row / Transaction Desktop` clickable to open `02B Transaction Detail Drawer`), and pagination controls.
- **Add & Edit Transaction (`03`) — Full Field Parity with `02B Transaction Details`:**
  - Desktop/Tablet: `460px` frosted slide-over `Overlay / Quick Entry Drawer` (`Blur 40`), `Esc` shortcut pill, `[ Expense | Income ]` segmented pill, `$2,450.00` hero numeric well (`32px`), `Description` and `Category & Date` frosted inputs, payment chips (`Bank Transfer`, `Card`, `E-Wallet`), split `Settlement Account` (`Wise USD (···· 9104)`) + `Linked Invoice` (`#FNL-2026-084`), dashed `Dropzone / Receipt Attachment` (`Icon / Wave Receipt`), `Recurring Retainer Entry` card (`Icon / Profit Pouch`), and `LEDGER NOTE` box matching `Overlay / Transaction Detail Drawer` (`02B`).
  - Mobile (`375px`): `32px` top-rounded Frosted Bottom Sheet adapted for one-handed entry.

### 4.4 Invoicing & Client Directory (`04`, `05`, `06`)

- **Invoice Manager Pipeline (`04`):** Status pipeline pills (`All`, `Paid`, `Pending`, `Overdue`, `Draft`), invoice summary tiles, and clean glass pipeline rows.
- **Interactive Invoice Builder & A4 Preview (`05`):**
  - Desktop/Tablet: $50:50$ split-screen pairing a frosted editor pane (5 `Input / Text Field` rows + dynamic line items + tax toggle) with a high-legibility white/slate A4 invoice preview branded with the Finly lockup.
  - Mobile: Full-pill `[ Edit Form | Live Preview ]` segmented toggle.
- **Client & Category Directory (`06`):** Active clients (`Northstar Studio`, `Meridian Labs`, `Serein Botanicals`, `Lumen Architecture`) paired with 3D client/category accessories, LTV summaries, and 11% VAT rules.

### 4.5 Financial Reports & Analytics (`07`)

Distinct `8:4` + 3-column bento **Reports & Analytics View** (`Desktop 2872 Light / 3383 Dark`, plus Tablet/Mobile adaptations):

1. **Analytical Sub-Navigation Bar:** Clean report tabs (`Summary`, `Cashflow & Forecast`, `Profit & Tax Reserve`, `Client & Category Margin`) paired with right-aligned full-pill period filters (`All Accounts ▾` and calendar-badged `FY 2026 · YTD ▾` `Pill / Fiscal Period Scope`), plus `Export PDF / CSV ↓`.
2. **Asymmetric Hero Row (`8-Col + 4-Col`, `24px` gutter):**
   - _Left (`8-Col`):_ `Income vs. Expenses` (`12-month income vs. expenses · Peak May 2026`) — 12-month capsule chart (`+$40k` to `-$40k`) with `Control / Chart Timeframe Filter` (`1W | 1M | 3M | 6M | 1Y`), highlighting `May 2026` (`+$33,800` Income / `-$32,600` Expenses / `+$1,200 Net`) with diagonally hatched Slate expense bar.
   - _Right (`4-Col`):_ Stacked Financial Summary & Health Rail showing `Total Income · YTD 2026` (`+8.7%`), `Total Expenses · YTD 2026` (`-6.3%`), `Net Profit Margin · YTD 2026` (`+21.4%`), hairline dividers, and a segmented horizontal **Cashflow & Tax Readiness** bar (`76/100`).
3. **Bottom 3-Column Analyst Bento Grid (`4 + 4 + 4`, `24px` gutter):**
   - _Card 1 (`Expense Allocation`):_ Semi-transparent dual-tone donut ring with bold center metric, 4-item aligned percentage legend (`Housing / Ops`, `Software & Tools`, `Tax Reserve`, `Contractors`), and single-line takeaway.
   - _Card 2 (`Forecast & Runway`):_ Smooth 6-month dual-line Income vs. Expense trajectory with floating `+21.4% projected` glass callout pill and runway note (`9.4 months of runway if current client income stays steady.`).
   - _Card 3 (`Finly Assistant` / `Q4 Summary`):_ High-contrast signature anchor card (`bg/analyst-anchor` — Deep Forest Slate glass in Light Mode / frosted sage-tinted glass in Dark Mode) with plain executive summary paragraph, inline status pills (`Spending Trends: Stable`, `Invoices: 92% Collected`), 3D accessory, and full-pill `"Ask Finly..."` prompt bar.

### 4.6 Settings, Empty & Sync Recovery States (`08`, `09`, `10`)

- **Settings & Workspaces (`08`):** Workspace/tax form (`Northstar Studio (Business)`, `nadia.putri@studio.id`, `11% VAT · Prefix #FNL-2026-`), currency pill selector, 3-card Role Preset selector with 3D icons (`Personal`, `Freelancer`, `Studio / UMKM`), `Auto-Reserve 11% VAT Vault`, `Auto Currency Conversion`, `Appearance` (`Light` / `Dark`), `Passkey & Touch ID`, `Auto-Post Paid Invoices to Ledger`, and `Read-Only Bookkeeper Portal`.
- **Empty State (`09`) & Sync Recovery State (`10`):** Calm `State / Empty Bento Card` and `State / Error Bento Card` with `Saved Offline` trust pills, `Offline Backup` metrics, plain recovery copy (`Connection expired 2h ago · Sign in again to resume syncing.`), and `Reconnect Bank →` / `Work Offline` full-pill CTAs.

---

## 5. Complete Live File Inventory (8 Pages)

| Page #    | FigCraft Page Name                 | Contents & Dimensions                                                                                                              | Screen / Board Count        |
| --------- | ---------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- | --------------------------- |
| **1**     | `00_Cover_&_Presentation`          | Showcase Slides `01–05` (`1600×1200px` 4:3)                                                                                        | 5 Showcase Slides           |
| **2**     | `01_Design_Tokens_&_Styles`        | Visual Light & Dark Token Specification Boards (`1600×1626px`)                                                                     | 2 Token Boards              |
| **3**     | `02_Brand_&_Icons`                 | Finly SVG Mark, Lockups, 24px Vector Icons & 24 Master 3D Icons (`1440×1398px`)                                                    | 1 Spec Board                |
| **4**     | `03_Components_Library`            | Master Controls, Inputs, Charts, Cards, Rows, Nav, Modals, Popovers & Detail Drawers (`111` Components + `11` Sets = `122` Assets) | 4 Library Boards            |
| **5**     | `04_Dashboard_&_Core_Screens`      | Desktop `1440×1072px` Screens `01–10` + Interactive Overlays `01B`, `01C`, `01D`, `02B`, `06B` (Light + Dark)                      | **30 Screens**              |
| **6**     | `05_Auth_&_Onboarding_All_Devices` | Desktop (`1440×960`), Tablet (`768×1024`), Mobile (`375×812`) Flows `01–05` (Light + Dark)                                         | **30 Screens**              |
| **7**     | `06_Tablet_Responsive_768px`       | Tablet `768×1120px` Core App Screens `01–09` incl. Clients, Empty & Sync Recovery (Light + Dark)                                   | **18 Screens**              |
| **8**     | `07_Mobile_Responsive_375px`       | Mobile `375×812px` Core App Screens `01–10` + `01B` Notifications Sheet (Light + Dark)                                             | **22 Screens**              |
| **Total** | **Full Deliverable Matrix**        | **100 App & Auth Screens (`50 Light + 50 Dark`) + 12 Showcase/Library/Token Boards**                                               | **112 Top-Level Artboards** |

### 5.2 Companion Package & Exported Code/Asset Deliverables

| Folder / File                             | Purpose & Format                                                                                                                                                                                                                                                                         | Sync Status                      |
| ----------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------- |
| `design-tokens/`                          | Exported DTCG 2025.10 JSON (`finly-tokens.dtcg.json`), FigCraft/REST JSON (`finly-tokens.variables.json`), CSS custom properties (`finly-tokens.css`), and Tailwind v4 `@theme` (`finly-tokens.tailwind.css`) across all 77 live variables (`Primitives`, `Semantic`, `Spacing & Radii`) | 100% Live Export                 |
| `prototype/`                              | Interactive multi-device HTML/CSS/JS prototype (`index.html`, `styles.css`, `app.js`) covering Auth Suite (`01–05`), all 10 Core Views + overlays, live Light/Dark switch, capsule charts, and plain-language UI copy                                                                    | 1:1 Token-Synced                 |
| `finly_3d_icons/`                         | 36 Blender-rendered Liquid Glass icons (Blender source, `512px`/`1024px`/`2048px` alpha PNGs, `.glb`, `.obj`/`.fbx`); 24 core accessories embedded as master components on `02_Brand_&_Icons`                                                                                            | Production Ready                 |
| `finly_3d_charts/`                        | 3 bespoke Blender 3D chart renders (Liquid Glass Hero, Matte Clay Bento, Crystal Monolith Dark) in `1600×1000` alpha PNGs & `.glb`                                                                                                                                                       | Optional Marketing / Hero Assets |
| `Finly_Architecture_&_Workflows.figcraft` | Companion FigCraft system architecture, flow diagrams, and UX journeys                                                                                                                                                                                                                   | Reference Kit                    |
| `Finly_Brand_Logo.svg`                    | Master vector SVG (`40×40px`) brand mark                                                                                                                                                                                                                                                 | Production Ready                 |

---

## 6. UI Design System, Variables & Glass Styles

### 6.1 Strict 2-Color & Ultra-Transparent Liquid Glass Variables (`Semantic`)

All colors are bound in **Variables** (`Primitives` $\rightarrow$ `Semantic` with `Light` and `Dark` modes):

| Category              | Semantic Token           | Light Mode Value      | Dark Mode Value        | Role & Material Spec                                                                             |
| --------------------- | ------------------------ | --------------------- | ---------------------- | ------------------------------------------------------------------------------------------------ |
| **Canvas**            | `bg/canvas-base`         | `#EFF2EF` (`100%`)    | `#0F1312` (`100%`)     | Alabaster / Obsidian base canvas beneath translucent glass                                       |
| **Glow Orbs**         | `bg/canvas-glow`         | `#8BB8A5` (`27.8%`)   | `#8BB8A5` (`18.0%`)    | Ambient Calm Eucalyptus Sage light diffusion orb                                                 |
| **Glow Orbs**         | `bg/canvas-glow-slate`   | Slate (`10.2%`)       | Slate (`14.9%`)        | Ambient Deep Slate depth orb pairing behind transparent cards                                    |
| **Liquid Glass**      | `bg/glass-surface`       | `#FCFDFC` (`45.9%`)   | `#181C1B` (`42.0%`)    | Primary bento card & sidebar fill (`~54–58%` transparent, Blur `36px`)                           |
| **Liquid Glass**      | `bg/glass-elevated`      | `#FFFFFF` (`52.2%`)   | `#1C211F` (`47.8%`)    | Floating docks, auth cards, tooltips & drawers (`~48–52%` transparent, Blur `36–40px`)           |
| **Glass Popover**     | `bg/glass-popover`       | `#FFFFFF` (`76.0%`)   | `#161B19` (`80.0%`)    | High-legibility scrim for modals, notification dropdowns & workspace switchers (`VariableID:77`) |
| **Liquid Glass**      | `bg/glass-subtle`        | `#E8ECE9` (`36.1%`)   | `#2A312F` (`34.1%`)    | Wells, subtle inputs, trust pills & secondary segments (`~64–66%` transparent)                   |
| **Analyst Anchor**    | `bg/analyst-anchor`      | Deep Slate (`85.9%`)  | Frosted Sage (`16.1%`) | Signature `Finly Assistant` summary anchor card surface                                          |
| **Analyst Pill**      | `bg/analyst-pill`        | Slate/White (`10.2%`) | Dark (`45.9%`)         | `"Ask Finly..."` prompt pill fill inside anchor card                                             |
| **Specular Rim**      | `border/glass-rim-start` | `#FFFFFF` (`65.1%`)   | `#FFFFFF` (`18.0%`)    | Top-left $1\text{px}$ refractive specular rim gradient start                                     |
| **Specular Rim**      | `border/glass-rim-end`   | `#FFFFFF` (`14.9%`)   | `#FFFFFF` (`3.9%`)     | Bottom-right $1\text{px}$ refractive specular rim gradient end                                   |
| **Structural Border** | `border/subtle`          | `#18201D` (`7.8%`)    | `#EFF3F1` (`10.2%`)    | Hairline dividers, inactive track borders & active chart lane rims                               |
| **Input Outlines**    | `border/input-default`   | `#18201D` (`14.0%`)   | `#EFF3F1` (`15.0%`)    | Crisp $1\text{px inside}$ outline on Default/Filled fields, Search Pill & Empty/Filled OTP cells |
| **Input Outlines**    | `border/input-hover`     | `#3D6B58` (`42.0%`)   | `#8BB8A5` (`42.0%`)    | Calm Sage $1\text{px inside}$ hover border cue                                                   |
| **Input Outlines**    | `border/input-error`     | `#18201D` (`52.0%`)   | `#EFF3F1` (`55.0%`)    | Balanced 2-color validation outline (`1.5px inside`) & dashed dropzone outline (`1px`, `[5,4]`)  |
| **Input Outlines**    | `border/input-disabled`  | `#18201D` (`6.0%`)    | `#EFF3F1` (`7.0%`)     | Subtle $1\text{px inside}$ hairline bounding disabled inputs                                     |
| **Ink**               | `text/primary`           | `#18201D`             | `#EFF3F1`              | High-contrast ink for headings & tabular KPI numerals (`100%` opacity)                           |
| **Ink**               | `text/secondary`         | `#4E5A56`             | `#A2AEA9`              | Secondary labels & metadata                                                                      |
| **Ink**               | `text/muted`             | `#7D8985`             | `#6D7975`              | Placeholders, disabled text & axis ticks                                                         |
| **Brand Accent**      | `brand/primary`          | `#3D6B58`             | `#8BB8A5`              | Primary pills, `1.5px` Focus-Visible input border, FABs & active highlights                      |
| **Brand Accent**      | `brand/primary-hover`    | `#325848`             | `#9EC6B5`              | Hover state for primary interactive pills                                                        |
| **Brand Contrast**    | `brand/on-primary`       | `#FCFDFC`             | `#18201D`              | Text & icons inside Calm Sage primary buttons                                                    |
| **Brand Tint**        | `brand/glass-tint`       | `#3D6B58` (`12.2%`)   | `#8BB8A5` (`16.1%`)    | Active sidebar nav pill & positive capsule fill                                                  |
| **Brand Link**        | `brand/text-link`        | `#345E4D`             | `#8BB8A5`              | Inline action links & active month labels                                                        |
| **Status**            | `status/positive-text`   | `#2E664F`             | `#8BB8A5`              | `+` Income numerals, _Paid_ status & strength meter label                                        |
| **Status**            | `status/positive-glass`  | `#3D6B58` (`12.2%`)   | `#8BB8A5` (`16.1%`)    | Translucent Sage status pill fill                                                                |
| **Status**            | `status/neutral-glass`   | `#18201D` (`7.8%`)    | `#EFF3F1` (`12.2%`)    | Expense capsule fill & neutral/overdue badge fill                                                |
| **Elevation**         | `shadow/card`            | `#18201D` (`3.9%`)    | `#000000` (`23.9%`)    | Soft ambient drop shadow behind floating glass surfaces                                          |
| **Elevation**         | `shadow/dock-highlight`  | `#FFFFFF` (`54.9%`)   | `#FFFFFF` (`16.1%`)    | Crisp $1\text{px}$ top inner highlight on floating docks & popovers                              |

### 6.2 2-Color Duotone Chart Palette

- `chart/income`: `#3D6B58` (Light) / `#8BB8A5` (Dark) — Active positive capsule fill & primary donut slice (`chart/category-1`).
- `chart/income-fade`: `0%` bottom fade gradient stop (`S:5`).
- `chart/expense`: `#18201D` at `65.1%` (Light) / `#EFF3F1` at `58.0%` (Dark) — Active hatched expense capsule fill & slate series marker.
- `chart/category-2..4`: Sage `54.9%`, Slate `65.1%` / `60.0%`, Slate `27.8%` / `25.9%`.

### 6.3 Typography Scale & Effect Styles

- **Type Styles (`S:6`–`S:16`):** _Plus Jakarta Sans_ for `Display/KPI Hero` (`32px SemiBold tnum`), `Display/KPI Card` (`28px SemiBold tnum`), `Heading/H1` (`30px SemiBold`), `Heading/H2` (`22px SemiBold`), `Heading/H3` (`18px SemiBold`), and `Brand/Wordmark` (`20px SemiBold -0.03em`); _Inter_ for `Body/Large` (`15px`), `Body/Regular` (`14px`), `Body/Small` (`12px`), `Label/Pill` (`13px SemiBold`), and `Numeric/Table Amount` (`14px SemiBold tnum`).
- **Effect & Paint Styles (`S:1`–`S:4`):** `Glass/Card Surface (Blur 36)` (`S:1`), `Glass/Floating Dock & Popover (Blur 36)` (`S:2`), `Glass/Drawer & Modal Overlay (Blur 40)` (`S:3`), `Glass/Specular Rim` (`S:4`).

### 6.4 Whitespace & Corner Radii (`Spacing & Radii` Collection)

- **Grid & Gutters:** `8px` spatial unit; `40px` Desktop canvas margin; `24px` bento gutters on Desktop (`20px` Tablet, `16px` Mobile); `28px–32px` Desktop bento card padding (`24px` Tablet, `20px` Mobile).
- **Corner Radius Scale:**
  - Bento Cards, Sidebar, Drawers & Auth Showcase Containers: `28px–32px`
  - Inner Glass Wells (`Well / Hero Numeric Input`, `Tooltip` Popovers, A4 Sheet, `Dropzone`): `20px–24px`
  - Frosted Inputs & OTP Cells: `16px`
  - Buttons, Search Pill, Segmented Pills, Filter Chips, Status Badges, Trust Pills & Mobile Dock: `9999px`

---

## 7. Multi-Device Responsive Matrix

| Specification              | Desktop ($\ge 1024\text{px}$)                                   | Tablet (`768px`)                                         | Mobile (`375px`)                                         |
| -------------------------- | --------------------------------------------------------------- | -------------------------------------------------------- | -------------------------------------------------------- |
| **App Frame Dimensions**   | `1440×1072px`                                                   | `768×1120px`                                             | `375×812px`                                              |
| **Auth Frame Dimensions**  | `1440×960px`                                                    | `768×1024px`                                             | `375×812px`                                              |
| **Navigation Chrome**      | Floating `256px` Glass Sidebar                                  | Floating `80px` Glass Icon Rail                          | Floating `335×64px` Pill Dock + centered `+` FAB         |
| **Auth Layout**            | `45:55` Split-Screen (Form + `32px` Bento Showcase)             | Centered `480px` Elevated `32px` Glass Card + Trust Pill | Centered `335px` Elevated `28px` Glass Card + Trust Pill |
| **Input & Control Polish** | Single-line `inside` strokes (`clip: false`), no overhang halos | Touch-friendly `44px+` controls                          | Full-width `335px`/`295px` fields & `48×56px` OTP grid   |

---

## 8. Frontend Tech Stack & Engineering Architecture (Frontend Only)

> **Scope Boundary:** The application layer is **strictly frontend-only** (client-side SPA with local/mocked state and zero backend/server dependencies).
>
> **Engineering & Quality Mandate:** THE FOLDER STRUCTURE MUST BE PROFESSIONAL, EASY TO READ, EASY TO UNDERSTAND, AND WELL-ORGANIZED; THE CODE MUST BE CLEAN, READABLE, EASY TO MAINTAIN, EASY TO READ, WELL-ORGANIZED, PROFESSIONAL, OPTIMAL, AND SECURE; AND THE CODE MUST BE PIXEL-PERFECT WITH THE DESIGN. THERE MUST BE NO OMISSIONS AND NO ERRORS.

| Layer             | Technology       | Role in Finly                                                                                                                                                                                                                                                    |
| ----------------- | ---------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **UI Framework**  | **React**        | Declarative, component-driven implementation of Finly's atomic UI library, bento grids, interactive charts, drawers, and Light/Dark theme switching.                                                                                                             |
| **Routing**       | **React Router** | Client-side navigation across Gatekeeper auth/onboarding flows (`01–05`) and the 5 core app modules (`Dashboard`, `Transactions`, `Invoices`, `Analytics`, `Settings`) plus Empty & Sync Recovery states.                                                        |
| **Language**      | **TypeScript**   | Strict static typing for financial domain entities (transactions, invoices, clients, workspaces, KPI summaries), component variants, and token/theme contracts.                                                                                                  |
| **Styling**       | **Tailwind CSS** | Utility-first styling integrated directly with `design-tokens/finly-tokens.tailwind.css` (`@theme`) and `design-tokens/finly-tokens.css` for the 2-color palette, `36px–40px` backdrop blur, specular rims, `28px–32px` bento radii, and `9999px` pill controls. |
| **Build Tool**    | **Vite**         | Fast local development server (HMR), asset bundling (`finly_3d_icons/`, `Finly_Brand_Logo.svg`), and optimized static SPA builds.                                                                                                                                |
| **Animation**     | **Motion**       | Smooth, physics-driven transitions for frosted slide-over drawers (`440px`/`460px`), mobile bottom sheets, `820px` Upgrade Pro modal, floating popovers, segmented pill indicators, and bento/chart reveals.                                                     |
| **Lint & Format** | **Biome**        | Unified, fast code formatting and linting (`biome check`) enforcing consistent TypeScript, React JSX, and stylesheet standards across the frontend codebase.                                                                                                     |
| **Unit Testing**  | **Vitest**       | Fast Vite-native unit and client-state test runner verifying financial math, currency/semantic formatting, ledger & invoice workflows, CSV export, auth validation, and multi-workspace `localStorage` isolation.                                                |

### 8.1 Project Folder Architecture (`finly-app`)

```text
finly-app/
├── public/
│   ├── icons-3d/
│   └── brand/
├── app/
│   ├── assets/
│   │   ├── brand/
│   │   └── icons/
│   ├── components/
│   │   ├── ui/
│   │   ├── glass/
│   │   ├── charts/
│   │   └── layout/
│   ├── features/
│   │   ├── auth/
│   │   ├── dashboard/
│   │   ├── transactions/
│   │   ├── invoicing/
│   │   ├── analytics/
│   │   └── settings/
│   ├── lib/                          # Pure Functions & Business Logic
│   │   ├── finance/
│   │   ├── formatting/
│   │   ├── workflows/
│   │   ├── auth/
│   │   └── utils.ts
│   ├── store/
│   │   ├── WorkspaceContext.tsx
│   │   ├── ThemeContext.tsx
│   │   └── storage.ts
│   ├── styles/                       # Stylesheet Global & Custom Utilities
│   │   └── style.css
│   ├── data/                         # Mock & Seed Data
│   │   ├── workspaces.seed.ts
│   │   ├── transactions.seed.ts
│   │   └── invoices.seed.ts
│   ├── types/                        # TypeScript Global (Domain Models)
│   │   ├── finance.types.ts
│   │   ├── workspace.types.ts
│   │   └── ui.types.ts
│   ├── routes/                       # Route Entry Points (React Router)
│   │   ├── auth/
│   │   ├── app/
│   │   └── layout.tsx
│   ├── root.tsx
│   └── routes.ts
├── tests/                            # Unit Testing (Vitest)
│   └── unit/
│       ├── finance/
│       ├── formatting/
│       ├── workflows/
│       ├── auth/
│       └── state/
└── ...config files                   # package.json, tsconfig.json, vite.config.ts, react-router.config.ts, biome.json, vitest.config.ts
```

### 8.2 Unit Testing Specification & Coverage Matrix (Vitest)

All pure business logic, formatters, validators, serializers, and client-side state stores must have deterministic unit test coverage in **Vitest** with zero skipped assertions:

1. **Net Cashflow & Margin:** Validates net cashflow totals (`inflow - outflow`), net profit margin percentages (including zero-income/divide-by-zero edge cases), MoM delta percentages, and runway month calculations (`netCashflow / monthlyBurn`).
2. **Automatic Tax Calculation:** Verifies `11% VAT` reserve calculations (`Auto-Reserve 11% VAT Vault`), invoice line-item subtotal/tax/grand-total rounding, and tax toggle enable/disable behavior.
3. **Chart & Readiness Metrics:** Validates 12-month `Cashflow Overview` & `Income vs. Expenses` capsule series aggregation, `Expense Breakdown` / `Expense Allocation` category shares summing to `100%`, forecast projections, and the **Cashflow & Tax Readiness** score (`0–100`, e.g., `76/100`).
4. **4-Currency Formatter:** Verifies locale-accurate formatting, symbol placement, decimal precision, and tabular numeric consistency across **`USD $`**, **`IDR Rp`** (zero-decimal/thousand-separator rules), **`EUR €`**, and **`GBP £`**, plus currency conversion helpers.
5. **Non-Color Semantic Signs:** Enforces explicit non-color indicators (`+` / `-` prefixes on inflows/outflows, directional delta arrows, neutral/positive status labels, and validation error strings) independent of hue.
6. **Ledger Filtering & Search:** Verifies case-insensitive search queries, type filter pills (`All`, `+ Income`, `- Expenses`), payment method filters (`Bank Transfer`, `Card`, `E-Wallet`), fiscal period scoping (`November 2026`, `FY 2026 · YTD`), and pagination slicing.
7. **Invoice Pipeline & Auto-Numbering:** Validates pipeline status transitions and filtering (`All`, `Paid`, `Pending`, `Overdue`, `Draft`), overdue detection against due dates, and sequential `#FNL-YYYY-NNN` auto-numbering (e.g., `#FNL-2026-084` $\rightarrow$ `#FNL-2026-085`).
8. **CSV Export Generator:** Verifies RFC-4180-compliant CSV output for `Export PDF / CSV ↓`, column header accuracy, proper quoting/escaping of commas, quotes, and newlines, and UTF-8 / formula-injection sanitization.
9. **Authentication & Input Validation (Auth & Onboarding):** Validates email format checks, `Control / Password Strength Meter` tiers (weak/fair/good/strong scoring, e.g., `Finly2026Sage` $\rightarrow$ `Good · Add a symbol for Strong`), password confirmation matching, 6-digit `Input / OTP Cell` validation & timer expiry (`00:45`), and workspace role/name onboarding constraints.
10. **Local State & Multi-Workspace Isolation (Workspace Switching, Quick Entry & `localStorage` Sync):** Verifies strict data isolation when switching between workspaces (_Northstar Studio_, _Nadia Freelance_, _Personal Vault_), Quick Entry (`03`) create/edit/delete parity with Transaction Details (`02B`), automatic posting of paid invoices, and resilient `localStorage` serialization, hydration, and corrupted-storage fallback.

### 8.3 Recommended Test File Structure (Using Vitest)

```text
tests/
└── unit/
    ├── finance/
    │   ├── cashflow-margin.test.ts          # Net cashflow, margins, runway, and 11% VAT calculations
    │   ├── tax-vat.test.ts                  # Automatic 11% VAT reserve & invoice tax rules
    │   └── chart-readiness-metrics.test.ts  # 12-month capsule data, category allocation & readiness score
    ├── formatting/
    │   ├── currency-formatter.test.ts       # USD ($), IDR (Rp), EUR (€), GBP (£) formatting
    │   └── semantic-signs.test.ts           # +/- signs, directional deltas & non-color labels
    ├── workflows/
    │   ├── ledger-filtering.test.ts         # Transaction filters, search query & pagination
    │   ├── invoice-pipeline.test.ts         # Invoice pipeline statuses & #FNL-YYYY-NNN auto-numbering
    │   └── csv-export.test.ts               # CSV export generator, escaping & formula safety
    ├── auth/
    │   ├── password-strength.test.ts        # Password strength meter & auth input validation
    │   └── otp-validation.test.ts           # 6-digit OTP validation, masking & resend timer
    └── state/
        └── workspace-storage.test.ts        # Workspace switching, Quick Entry & localStorage sync isolation
```

---

## 9. Quality Assurance & Commercial Hygiene Gate

Every release of `Finly_Finance_UI_Kit.figcraft` must pass these live verification checks:

1. **Zero Missing Fonts & Zero Orphaned Instances:** Verified `text.missingFonts = []` (100% open-source _Plus Jakarta Sans_ & _Inter_) and `node.find {orphaned: true} = 0` across all `2,227` instances and `122` library assets (`111` Components + `11` Component Sets).
2. **Zero Unnamed Containers & Clean Token Bindings:** Verified zero default `"Frame ..."` layer names, unified `Icon / Plus` (`2.0px`) across Desktop/Tablet/Mobile, centered sidebar chevron alignment, and `token.hardcoded-color = 0` after binding all paper-invoice, logo-mark, and status-dot tokens.
3. **Linked Components & Clean Light/Dark Overrides:** Master components in `02_Brand_&_Icons` and `03_Components_Library` remain cleanly bound across all screens; zero unbound white fills (`0`) or unbound dark text (`0`) on Dark Mode screens.
4. **Input, Chart & Clipping Hygiene:** Input variants use `clip: false` with single concentric `inside` outlines; `Chart / Cashflow Overview` uses pure nested Auto Layout; `type.weight = 0` across KPI numerals; real layout clipping resolved (`Library / 02` row container & `02_Brand_&_Icons` 3D header).
5. **Plain, Realistic Copywriting:** Zero _Lorem Ipsum_ and zero leaked internal jargon (`2-Color`, `Liquid Glass`, `A4`, `OAuth`, `Inspector`, `Asymmetric`, `Unlock AI`) across Pages `03–07` and `prototype/` after the copywriting audit; realistic data (`Nadia Putri`, `nadia.putri@studio.id`, `Northstar Studio`, `Meridian Labs`, `Serein Botanicals`, `#FNL-2026-084`).
6. **WCAG 2.1 AA Contrast & Micro-Type Compliance:** Verified `color.contrast = 0` and `type.too-small = 0` (`11px` minimum floor enforced across badges, eyebrows, and captions) across all `112` artboards via `design.audit` (`scope: "document"`).
7. **Interactive Click-Prototype & Export Parity:** Verified end-to-end FigCraft click navigation (`Finly Desktop App (Light)` and `Auth & Onboarding (Light)`), 1:1 token alignment with `design-tokens/` & `prototype/styles.css`, and field parity between `New Transaction` and `Transaction Details`.
8. **Frontend Build, Unit Tests & Code Hygiene:** TypeScript type-checking, Vite static production build, `biome check` lint/format verification, and `vitest run` unit test suite (all 10 coverage domains) pass cleanly for the frontend-only React + Tailwind CSS implementation.
