# Product Requirements Document (PRD): Commercial UI/UX Design Kit

**Product Name:** Finly — Personal, Freelance & Micro-Business Finance UI Kit

**Version:** `1.1.5`

**Master Source File:** `Finly_Finance_UI_Kit.figcraft`

**Brand Identity:** Finly — Strict 2-Color Minimalist System (**Color 1:** Architectural Alabaster & Deep Slate `#EFF2EF` / `#18201D` + **Color 2:** Calm Eucalyptus Sage `#3D6B58` / `#8BB8A5`)

**Aesthetic Direction:** Ultra-Transparent Liquid Glass & Calm Minimalist Bento — 2-Color Duotone Palette, Sculptural Full-Rounded Cards (`28px–32px`), Full-Pill Controls (`9999px`), Glassmorphic 3D Accessories & Generous Whitespace

**Document Owner:** Lead UX/UI Product Designer

**Supported Viewports:** Desktop Web (`1440px`), Tablet (`768px`), Mobile App (`375px`)

**Theme Architecture:** 1-Click Design Variables (`Primitives`, `Semantic`, `Spacing & Radii`) & Glass Effect Styles — Adaptive 2-Color Liquid Glass Light Mode & Dark Mode

**Frontend Tech Stack:** React, React Router, TypeScript, Tailwind CSS, shadcn/ui (Base UI), Recharts, Vite, Motion, Biome, Vitest *(Frontend Only)*

**Scope:** Brand Identity & 3D Iconography Specs, End-to-End UX Architecture, Authentication & Onboarding Flows, Liquid Glass Bento Dashboard & Executive Analytics User Flows, Cash Flow Domain Rules & Variance/Runway Analytics, 2-Color Atomic UI Design System, Live File Architecture, Frontend Tech Stack, Project Folder Architecture & Vitest Unit Testing

---

## 1. Executive Summary

### 1.1 Product Vision

**Finly** is a commercial, production-ready financial management UI Kit designed to simplify **income tracking**, **expense logging**, **client invoicing**, and **executive cashflow analysis**. Finly pairs **fluid liquid glass materiality** (`35%` fill opacity / translucent surfaces with unified `35px` background blur across cards, interactive controls, and dropdown menus), **sculptural bento geometry**, and **24 bespoke 3D liquid glass icon accessories** + **20 Google Material Symbols Rounded vector icons** with a **strict 2-color minimalist palette**—offering **Freelancers**, **Micro-Businesses (MSME)**, and **Everyday Individuals** an uncluttered, serene cashflow workspace free from chromatic noise.

Grounded in established personal finance and business treasury practices (such as separating operating cash from long-term reserves/tax vaults, tracking receivables and payment timing, comparing actuals against projections, and accounting for multi-currency FX fees), Finly translates cashflow discipline into calm, scannable visual hierarchies without accounting bloat.

### 1.2 Brand Identity, Logo & 3D Glass Iconography

Finly's brand mark and 3D accessory suite exemplify the product's strict 2-color philosophy—combining **Calm Eucalyptus Sage** (`#8BB8A5` / `#3D6B58`) and **Architectural Alabaster / Deep Forest Slate** (`#EFF2EF` / `#18201D`).

* **Official Brand Mark (Master Vector SVG — $40 \times 40\text{px}$):**

```svg
<svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect width="40" height="40" rx="12" fill="#8BB8A5" />
<rect x="0.5" y="0.5" width="39" height="39" rx="11.5" stroke="white" stroke-opacity="0.301961" />
<path d="M12 10H28V14.7059H17.7143V18.2353H25.7143V22.9412H17.7143V30H12V10ZM22.2857 24.1176H28V30H22.2857V24.1176Z" fill="#18201D" />
</svg>
```

* **Logo Anatomy & Master Variants (`02_Brand_&_Icons`):**

  * **Container Badge:** $40 \times 40\text{px}$ rounded square (`rx="12"`) filled with **Calm Sage Mist (`#8BB8A5`)** and framed by a $1\text{px}$ translucent specular rim (`rgba(255, 255, 255, 0.30)`).
  * **Monogram Glyph:** Custom geometric **"F."** in **Deep Forest Slate (`#18201D`)** with a grounded terminal block symbolizing ledger clarity.
  * **Master Components:** `Brand / Logo Mark / 40px`, `Brand / Logo Mark / 36px` (Tablet rail), `Brand / Logo Mark / 32px` (Mobile bar), and `Brand / Logo Lockup / Horizontal` (*Plus Jakarta Sans SemiBold*, `20px`, `-0.03em` tracking).

* **24 Master 3D Liquid Glass Accessories (`02_Brand_&_Icons` — `64×64px` Components):**

  * **Finance & Vaults:** `Icon 3D / Glass Wallet`, `Coin Stack`, `Credit Card`, `Piggy Vault`, `Safe Vault`, `Profit Pouch`, `Tax Tag`.
  * **Invoicing & Documents:** `Paid Invoice`, `Wave Receipt`, `Overdue Invoice`, `Digital Contract`, `Attachment Folder`, `Approved Stamp`, `Sent Envelope`, `Export PDF Badge`.
  * **Analytics, Workspaces & Security:** `Bar Chart`, `Trend Ribbon`, `Savings Target`, `MSME Storefront`, `Remote Laptop`, `Security Shield`, `Client Profile`, `Settings Gear`, `Growth Rocket`.

### 1.3 Core Aesthetic Philosophy: *"Ultra-Transparent 2-Color Liquid Glass"*

1. **Strict 2-Color Minimalist Discipline:** Every UI container, status badge, input outline, and chart is built exclusively from **Color 1 (Architectural Alabaster & Deep Slate)** and **Color 2 (Calm Eucalyptus Sage)**. Zero saturated reds, oranges, blues, or purples appear in the product UI.
2. **Fluid 35% / 35px Liquid Glass Materiality:** Glass surfaces, interactive elements, and dropdown menus run at unified `35%` fill opacity (`bg/glass-surface`, `bg/glass-elevated`, `bg/glass-subtle`, and `bg/glass-popover`: `35.0%` Light & Dark) with uniform `35px` background blur (`Blur 35`) and `1px` diagonal specular rim gradients over paired **Calm Sage** (`bg/canvas-glow`) and **Slate** (`bg/canvas-glow-slate`) ambient light diffusion orbs.
3. **Sculptural Bento & Full-Pill Geometry:** Bento cards use `28px–32px` rounded corners; all buttons, search bars, segmented controls, filter chips, sidebar active rows, trust badges, and mobile docks use `9999px` full-pill geometry; tabular typography (`tnum`) remains at `100%` contrast opacity for WCAG 2.1 AA legibility.
4. **Non-Color Semantics:** Income vs. Expense, invoice health, and validation errors rely on tonal contrast, `+` / `-` signs, directional arrows, diagonal hatch fills, explicit helper text, and calibrated hairline vs. `1.5px` borders.

---

## 2. Dual-Layer Target Audience & Cash Flow Domain Rules

### 2.1 End-User Personas (Product UX)

| Persona | Context & Behavior | Core Pain Points | Finly UX/UI Design Solution |
| --- | --- | --- | --- |
| **1. Independent Freelancer** | Manages project retainers, SaaS subscriptions, VAT set-asides, cross-border client billing, and FX fees across desktop and mobile. | Profit on paper doesn't equal cash in bank; late invoices; disorganized tax prep; hidden FX conversion costs; slow A4 formatting. | Split-screen New Invoice & live A4 preview; `Auto-Reserve 11% VAT Vault`; overdue invoice visibility; transparent FX/currency metadata (`0% Finly FX fee · Rate locked`); 2-color full-pill status badges (*Paid*, *Pending*, *Overdue*). |
| **2. Micro-Business / MSME Owner** | High-frequency daily transactions, seasonal revenue swings, and recurring bills; relies on tablet or phone on the move. | Mixing personal and business cashflow; spending before receivables arrive; paper receipts; short-term liquidity blind spots. | Full-pill `Workspace Switcher` (*Personal*, *Freelancer*, *Business*); one-handed `32px` frosted mobile bottom sheet; receipt scan dropzone; budget/runway visibility. |
| **3. General Individual** | Tracks salary, essential needs vs. discretionary wants, savings/bills, and monthly spending without spreadsheet fatigue. | Dropping complex finance apps due to tedious entry, noisy visuals, or spending more than earned. | Role setup tailoring; clean 2-color category breakdown (`50/30/20` & needs/wants clarity); calm Alabaster Light & Obsidian Slate Dark Glass modes. |

### 2.2 Cash Flow & Treasury Principles Applied to Finly

To keep Finly's financial metrics, copy, and analytics faithful to real-world cash management (while staying strictly within a *frontend-only* client-side scope):

1. **Cash Flow vs. Accounting Profit:** Positive net cashflow (`Cash Inflows - Cash Outflows`) measures actual liquidity and ability to cover near-term obligations—distinct from paper profit when client payments are delayed or equipment/capital outlays occur.
2. **Activity & Reserve Separation:** Distinguishes everyday operational cash inflows/outflows (retainers, client invoices, SaaS, rent, contractors) from dedicated reserves (`Auto-Reserve 11% VAT Vault`), savings/runway buffers, and long-term/financing items so available cash is never overstated.
3. **Receivables & Timing Discipline:** Surfaces open and overdue invoices (`Pending` / `Overdue`) alongside runway (`months of runway`) so users can spot liquidity gaps early, follow up on receivables, and avoid committing cash before funds settle.
4. **Budget vs. Actual & Multi-Currency Clarity:** Pairs historical/actual cash movements with category share visibility, forecast trajectories, and explicit currency/FX context (`USD $`, `IDR Rp`, `EUR €`, `GBP £`) so cross-border fees and exchange rates remain transparent.

### 2.3 Buyer Personas (Design System UX)

* **Product Designers & Studios:** Variable-driven library (`126` total master library assets: `114` Components and `12` Component Sets / Variant Groups across `Auto Layout`, `77` Live Variables, and `Effect Styles`) enabling instant Light/Dark mode and layout swaps across all `102` app & auth screens.
* **Frontend Developers:** Clean token naming with exact CSS/SwiftUI-ready RGBA alphas, unified `35%` glass fill opacity & `35px` backdrop blur values across all elements and dropdowns, single-line concentric `inside` input outlines (`clip: false` with zero clipped halo artifacts), Google Material Symbols Rounded SVG paths, and complete Light/Dark edge states.

---

## 3. Information Architecture & Adaptive Navigation

### 3.1 Gatekeeper & Primary Sitemap

* **Gatekeeper Flow (Authentication & Onboarding):**
  * `01 Sign In` $\rightarrow$ `04 Forgot & Reset Password`
  * `02 Sign Up & Strength Meter` $\rightarrow$ `03 6-Digit OTP Verification` $\rightarrow$ `05 Workspace Role & Currency Setup`
* **Authenticated App Destinations (5 Core Modules):**
  1. **Dashboard (Overview):** Financial pulse, 3D-accessorized `Net Cashflow` + KPI tiles (`$48,920.50`, `+$14,820.00`, `$8,650.00`), 12-month `Cashflow Overview`, `Expense Breakdown` category bars, `Recent Transactions`, and `Open Invoices`.
  2. **Transactions:** Searchable, filterable ledger with 3D summary metrics, full-pill filter bar, tabular amounts, composite cursor-based `"Load More"` pagination, and `Quick Entry` slide-over drawer / mobile bottom sheet.
  3. **Invoices:** Full invoice pipeline (`All`, `Paid`, `Pending`, `Overdue`, `Draft` with direct header `Clients` pill access), `New Invoice` (`#FNL-2026-084` interactive split-screen editor with live invoice preview), and **Clients** (client receivables & billing profiles, with spending categories and tax rules managed in `Settings`).
  4. **Reports:** Dedicated `8:4` + 2-column bento layout distinct from the Overview Dashboard, focused on `Expense Allocation` and `Forecast & Runway`.
  5. **Settings:** Modular 4-card layout (`Workspace Profile & Currency`, `Role & Cashflow Automation`, `Branding & Appearance`, `Security & Access`) with a simplified `Settings` `H1` matching the `Finly / Settings` breadcrumb, covering workspace/tax presets (`11% VAT`), spending categories, currency selector (`USD $`, `IDR Rp`, `EUR €`, `GBP £`), role presets (`Personal`, `Freelancer`, `MSME`), `Appearance` (`Light` / `Dark` with `• Auto-Sync OS` badge), `Two-Factor Login` (`• Active`), `Passkey & Touch ID`, `Auto Currency Conversion` (`• Live FX`), and read-only bookkeeper invite.

### 3.2 Responsive Liquid Glass Navigation & Strict Fixed Topbar

* **Global Fixed / Sticky Topbar (`Top Bar / Global Fixed Header` — Unified Across All 72 Core Screens):**
  * Pinned strictly at the top of the viewport above `Region / Page Content` (`position: sticky; top: 0; z-index: 40` in React/CSS; `index: 0` non-scrolling bar in FigCraft) as a full-pill (`9999px`) translucent Liquid Glass capsule (`bg/glass-elevated`, `35%` opacity, `Blur 35`, `Glass/Specular Rim`):
    * **Desktop (`1096×56px`, `padding: [6, 8, 6, 20]`):** `13px` Inter Breadcrumb on the left; `44×44px` `Button / Notification Circle` (with `7×7px` Calm Sage `Dot / Unread Notification`) + `44×44px` `Button / Theme Circle` (`8px` gap) on the right.
    * **Tablet (`620×56px`, `padding: [6, 8, 6, 18]`):** `13px` Inter Breadcrumb on the left; `44×44px` `Button / Notification Circle` (with unread dot) + `44×44px` `Button / Theme Circle` (`8px` gap) on the right.
    * **Mobile (`335×48px`, `padding: [6, 8, 6, 16]`):** `12px` Inter Breadcrumb on the left; `36×36px` `Button / Notification Circle` (with unread dot) + `36×36px` `Button / Theme Circle` (`6px` gap) on the right.
  * **Left Slot — `Breadcrumb / Navigation Trail`:** Hierarchical location trail (`Finly / Overview`, `Finly / Transactions / Entry Details`, `Finly / Invoices / #FNL-2026-084`, `Finly / Invoices / Clients / Northstar Studio`, etc.) using `text/secondary` for parent nodes, `text/muted` `/` separators, and `text/primary` (`SemiBold`) for the active route.
  * **Right Slot — `Group / Topbar Actions` (Global Utilities Only):** Notification bell dropdown/sheet trigger (`Icon / Bell` + unread indicator dot) and instant Light/Dark mode switch (`Icon / Theme`). Page-specific greetings, search inputs, filter chips, workspace switcher, and CTAs live strictly below in `Region / Page Content`.

* **Desktop ($\ge 1024\text{px}$, `1440×1144px` artboards):** Floating **Liquid Glass Left Sidebar** (`256px` wide, full-height `1080px`, `28px` radius, `35%` opacity, `Blur 35`, `Glass/Specular Rim`), housing the horizontal Finly lockup paired with the **`STARTER`** tier badge (`Badge / Starter Plan`), full-pill `+ New Entry` primary button (`Icon / Plus`, `brand/on-primary`, unified across all devices), `WORKSPACE` eyebrow, 4 primary navigation pills (`brand/glass-tint` active state: `Dashboard`, `Transactions`, `Invoices`, `Reports`) + hairline divider + `Settings`, the linked **`Card / Upgrade Pro` (`Variant=Sidebar`)** conversion card (`PRO` badge, `Growth Rocket` 3D icon, `Upgrade Now ↗` CTA), and user profile trigger pill (`Card / User Pill`: `Nadia Putri · Northstar Studio` with centered `Icon / ChevronDown`, toggling `Overlay / Account Menu Popover` / `01E`).
* **Tablet (`768×1192px` artboards):** Floating **`80px` Liquid Glass Mini-Rail** (`1136px` full-height, `Blur 35`) featuring the `36px` Finly mark, circular `+` action button (`Icon / Plus`, `brand/on-primary`), centered icon indicators, and circular `NP` avatar footer (`Nav / Tablet Glass Rail`), paired with the `620×56px` Fixed Global Topbar.
* **Mobile (`375×812px` artboards):** Floating **`335×48px` Fixed Global Topbar** (`9999px` pill, `Blur 35`) at the top paired with a floating **Liquid Glass Bottom Pill Dock** (`335×64px`, `9999px` radius, `Blur 35`, luminous top highlight) featuring 4 navigation tabs flanking a centered circular (`9999px`) `+` FAB in `brand/primary` (`Nav / Mobile Glass Bottom Dock`, centered `Icon / Plus`, `brand/on-primary`), plus **`01B Notifications Sheet`** (`32px` top-rounded frosted bottom sheet, `Blur 35`).

---

## 4. Core User Flows & Screen Specifications

### 4.1 Authentication & Onboarding Suite (`05_Auth_&_Onboarding_All_Devices`)

30 screens total (`10 Desktop 1440×960`, `10 Tablet 768×1024`, `10 Mobile 375×812` across Light & Dark):

1. **Desktop Sign In (`01`) & Sign Up (`02`):**
   * **$45:55$ Split-Screen Architecture** over paired `Calm Sage` (`bg/canvas-glow`) and `Slate Depth` (`bg/canvas-glow-slate`) ambient orbs.
   * **Left Form Pane (`400px` max-width):** Finly lockup, editorial heading, calm subtitle, crisp frosted inputs (`Full Name`, `Work Email`, `Create Password` e.g. `Finly2026Sage` matching the 3/4 `Good · Add a symbol for Strong` state), `Control / Password Strength Meter`, full-pill primary CTA (`Continue to Verification →`), and `"Already have an account? Sign in"` footer.
   * **Right Showcase Bento (`772×896px`, `32px` radius):**
     * *Sign In:* Showcase headline + `Net Cashflow` & `Paid Invoices` glass cards + invoice row preview.
     * *Sign Up:* `"Studio & Freelancer Ready"` eyebrow pill, centered headline (`"Real-time cashflow, VAT reserves & client invoices."`), live `Chart / Cashflow Overview` capsule instance, 2-column 3D bento highlights (`Smart Tax Vault` + `Auto 11% VAT` and `Client Invoices` + `92% Settled`), and `"Email Verification · Custom Workspaces · Private & Secure"` trust pill.
2. **Tablet Sign In (`01`) & Sign Up (`02` — `768×1024px`):**
   * Centered `480px` `Card / Elevated Glass Sign Up` (`32px` radius, `36px` padding, `Blur 35`) over dual Sage + Slate ambient glow orbs, including subtitle, `"Already have an account? Sign in"` footer, and floating `"Email Verification · Custom Workspaces"` trust pill below.
3. **Mobile Sign In (`01`) & Sign Up (`02` — `375×812px`):**
   * Sign Up wraps form controls inside `Card / Elevated Glass Sign Up Mobile` (`28px` radius, `24px/20px` padding, `bg/glass-elevated` `35%` + `Blur 35`) over dual ambient glow orbs, paired with a floating `"Protected with email verification"` pill below.
4. **6-Digit OTP Verification (`03`):** Centered frosted glass card displaying six $48 \times 56\text{px}$ `Input / OTP Cell` glass tiles (`16px` radius), active Calm Sage cell outline, masked email notice, countdown timer (`00:45`), and `Verify & Continue` pill CTA.
5. **Forgot & Reset Password (`04`):** Recovery email + New Password / Confirm Password fields with `Control / Password Strength Meter`.
6. **Workspace Role & Currency Setup (`05`):** 3-card interactive role selector (`Personal`, `Freelancer`, `Micro-Business`) paired with 3D icons, workspace name field (`Northstar Studio`), full-pill currency chips (`USD $`, `IDR Rp`, `EUR €`, `GBP £`), and `Launch Finly Workspace →` CTA.

### 4.2 Overview Dashboard (`01 Overview Dashboard` — Light & Dark)

Built on a `24px` bento grid with `28px` internal card padding (`Desktop 1440×1144` including the `56px` Fixed Global Topbar):

* **Top Row (Hero Vault + 2 KPI Bento Cards):**
  1. **Net Cashflow (Wide Hero Card):** `$48,920.50`, `Runway 8.4 mos · 68.4% net margin`, `+14.2% vs Oct` pill badge, `Accessory 3D / Safe Vault`, and split recessed well (`Inflow +$14,820` | `Outflow -$6,420`).
  2. **Total Income:** `$14,820.00`, `14 settled payments · +14.2% MoM`, `+14.2%` pill, `Accessory 3D / Coin Stack`.
  3. **Pending Invoices:** `$8,650.00`, `4 open invoices · $2,450 overdue`, `2 Overdue` outlined pill badge, `Accessory 3D / Overdue Invoice`.
* **Middle Row (`8:4` Analytical Bento Split):**
  * **`Chart / Cashflow Overview` (Master Component `675`):** Responsive **capsule flow chart** with clean segmented timeframe filter pills (`1W | 1M | 3M | 6M | 1Y`, with no floating tooltip overlapping the top card frame), `$0` center baseline (`+$20k`, `+$10k`, `$0`, `-$10k`, `-$20k` gridlines), mirrored `8px`-radius Income & Expense capsules, automatic vertical frosted highlight lane on each timeframe's peak column paired with a smart-docked Variance Glass Popover (default `1Y`: `Jan`–`Dec`, subtitle `12-month cashflow · Peak Oct 2026`, highlighting `Oct` with `+$14,820` Income / `-$6,420` Expenses / `+$8,400 Net`; `1M`: `Week 1`–`Week 4`, subtitle `30-day cashflow · Peak Week 3`, highlighting `Week 3` with a left-docked `Nov · Week 3` popover showing `+$9,800 Net`, `+$13,200` Income, and `-$3,400` Expenses).
  * **`Chart / Expense Breakdown`:** `$6,420.00 Nov total` (`-4.8%` badge), segmented 2-color proportional 4-segment horizontal capsule strip (`42% | 26% | 19% | 13%`) with interactive hover/focus scale microinteractions (`scale-y-[1.28]`, inactive sibling dimming) and Liquid Glass Base UI tooltips scoped strictly to the top composition strip, 4 static category rows (`Studio & Operations $2,696 · 42%`, `Software & Cloud $1,669 · 26%`, `Contractors & Legal $1,220 · 19%`, `Travel & Client Meals $835 · 13%`) with static 12-capsule intensity meters (no row-level tooltips), and clean footer caption (`4 categories · Nov 2026`).
* **Bottom Row (`6:6` Feeds):** `Recent Transactions` (`View ledger →`, featuring `Northstar Studio — Q4 Retainer +$4,800.00`, `Karya Coworking Space -$1,240.00`) and `Open Invoices` (`View invoices →`, featuring `#FNL-2026-084 · Meridian Labs` `Due Dec 08`, `#FNL-2026-083 · Serein Botanicals`).

* **Interactive Overlays & Conversion States (`01B`, `01C`, `01D`, `01E`, `02B`, `06B`):**
  * **`Overlay / Notification Dropdown` (`01B` Desktop + Mobile Sheet):** Fluid `35%` translucent glass menu (`bg/glass-popover`, `Blur 35`), unread Calm Sage badge on header bell, filter tabs (`All | Payments | Alerts`), `Mark all read`, and itemized alerts (including invoice payment settlements, overdue reminders, and cashflow alerts).
  * **`Overlay / Upgrade Pro Modal` (`01C`):** `820px` frosted modal (`Blur 35`) with Monthly / Yearly (`Save 20%`) cadence segmented pill, 3 tier comparison cards (`Starter $0`, `Finly Pro $19` with `Icon 3D / Growth Rocket`, `Studio Team $39`), `Esc` close pill, and 14-day trial lock trust bar. Also linked from `Card / Upgrade Pro` (`Variant=Sidebar` in sidebar & `Variant=Banner` in horizontal web/settings banner).
  * **`Overlay / Workspace Switcher Dropdown` (`01D`):** `304px` fluid glass popover (`bg/glass-popover` `35%`, `Blur 35`) switching between *Northstar Studio* (active + Check), *Nadia Freelance*, *Personal Vault*, and `+ Create New Workspace`.
  * **`Overlay / Account Menu Popover` (`01E` — Sidebar Profile Menu):** Two-state Component Set (`State=Logged In` / `State=Logged Out`, `bg/glass-popover` `35%`, `Blur 35`, `Glass/Specular Rim`) anchored `10px` above the sidebar `Card / User Pill`. **Never displays `Log In` and `Log Out` simultaneously:**
    * **`State=Logged In` (`264×214px`, shown on `01E Light` / `Dark`):** Header (`Nadia Putri` / `nadia.putri@studio.id`), **`My Profile`** (navigates to `08 Settings` Light/Dark), **`Help`**, hairline divider, and **`Log Out`** (`logout` icon, navigates to `01 Sign In`).
    * **`State=Logged Out` (`264×174px`):** Header (`Guest Session` / `Not signed in`), **`Help`**, hairline divider, and **`Log In`** (`Auth Page` badge, `login` icon, navigates to `01 Sign In`).
  * **`Overlay / Transaction Detail Drawer` (`02B`) & `Overlay / Client Detail Drawer` (`06B`):** `440px` (`35%` opacity, `Blur 35`) frosted slide-over drawers matching `02` (`Transactions` background `H1` parity) and `06` (`Clients`), featuring hero metric wells, consistent cross-screen invoice links (`#FNL-2026-081` on *Northstar Studio — Q4 Product Retainer*; `Due Dec 08, 2026` on `#FNL-2026-084 · Meridian Labs`), linked PDF receipt (`Wave Receipt` 3D icon, `retainer_q4_receipt.pdf`, `248 KB · Verified PDF` badge + download), ledger notes / recent invoices, and Edit/Delete or `+ New Invoice` actions.

### 4.3 Transactions & Quick Entry (`02`, `02B`, `03`)

* **Transactions (`02`):** Summary trio (`Total Inflow +$14,820.00`, `Total Outflow -$6,420.00`, `Tax & Receipt Vault 94% Verified`), top `Input / Search Pill` with `/` shortcut badge, filter chip row (`All (32)`, `+ Income (14)`, `- Expenses (18)`, `Bank Transfer`, `November 2026 ▾`), crisp ledger rows (`64px+` breathing room, each `Row / Transaction Desktop` clickable to open `02B Transaction Detail Drawer`), and **Composite Cursor-Based `"Load More"` Pagination** (replacing classic numbered `1, 2, 3...` offset pages).
  * **Search-First & Filter-First Discovery:** Users rely on instant `/` keyword search and structured filter chips rather than guessing page numbers or cluttering compact mobile viewports with tiny page buttons.
  * **Why `"Load More"` Over Infinite Scroll & Offset:** Avoids `LIMIT / OFFSET` performance degradation at scale ($O(N)$ discard scans), eliminates row duplication or skipping when transactions are inserted/deleted in real time, removes expensive `COUNT(*)` queries (fetching `limit + 1` to compute `hasMore`), keeps the footer reachable, and preserves predictable keyboard (`Tab` / `Enter`) focus management.
  * **Full-Pill `"Load More Transactions"` Footer & Composite Keyset Cursor (`(createdAt, id)`):** Appends batches of `10–15` sorted records (`ORDER BY createdAt DESC, id DESC`) anchored strictly to the last loaded item's composite `(createdAt, id)` tie-breaker cursor so same-millisecond records stay deterministic.
  * **Frontend-to-Backend Data Contract (`CursorPage<T>`):** Client state and local `localStorage` filtering expose a unified API-ready interface (`items: T[]`, `nextCursor: { createdAt: string; id: string } | null`, `hasMore: boolean`) so future backend synchronization requires zero UI changes.
* **Add & Edit Transaction (`03`) — Full Field Parity with `02B Transaction Details`:**
  * Desktop/Tablet: `460px` frosted slide-over `Overlay / Quick Entry Drawer` (`35%` opacity, `Blur 35`), `Esc` shortcut pill, `[ Expense | Income ]` segmented pill (with non-white active segment styling in `brand/primary` `#3D6B58` Light / `#8BB8A5` Dark and high-contrast `brand/on-primary` `#FCFDFC` Light / `#18201D` Dark label over the translucent track so active and inactive tabs are clearly distinguishable), `$2,450.00` hero numeric well (`32px`), frosted `Description` input, side-by-side 2-column `Category` (`Select / Field` shadcn-style trigger: `Client Retainer` left-aligned + right-pinned `Icon / ChevronDown`) + `Date` (`Nov 24, 2026` `Input / Text Field`) inputs (`Row / Category & Date`), payment chips (`Bank Transfer`, `Card`, `E-Wallet`), split `Settlement Account` (`Select / Field` auto-filled with default connected account `Wise USD (···· 9104)`) + `Linked Invoice` (`Select / Field` auto-filled when opened from/posted by an invoice such as `#FNL-2026-081`, or optional selector), dashed `Dropzone / Receipt Attachment` (`Icon / Wave Receipt`), and `LEDGER NOTE` box matching `Overlay / Transaction Detail Drawer` (`02B`)—keeping Quick Entry lightweight by omitting the redundant `Recurring Retainer Entry` card (since `Auto-Reserve 11% VAT Vault` is governed in `Settings`) and reserving `Feedback / Glass Toast Pill` for post-submit confirmation rather than showing it while editing.
  * Mobile (`375px`): `32px` top-rounded Frosted Bottom Sheet adapted for one-handed entry.

### 4.4 Invoicing & Clients (`04`, `05`, `06`)

* **Invoices Pipeline (`04`):** Simplified `Invoices` `H1` header paired with a Desktop secondary `Clients` pill button (`42px` height linking directly to `06 Clients`) beside `+ Create Invoice`, status pipeline pills (`All (16)`, `Pending (2)`, `Overdue (2)`, `Paid (11)`, `Draft (1)`), invoice summary tiles (highlighting settled `$18,420.00` vs. awaiting `$6,200.00` and overdue `$2,450.00`), column headers (`INVOICE ID · CLIENT & DUE DATE` and `STATUS · AMOUNT (USD)`), settled timestamps on paid rows (`Paid Nov 15, 2026` on `#FNL-2026-081 · Northstar Studio`), and synced footer summary (`$8,650.00 awaiting payment`).
* **New Invoice & Live A4 Preview (`05`):**
  * Desktop/Tablet: Simplified `New Invoice · #FNL-2026-084` header with focused primary `Send Invoice` action (`0% Export VAT` vs. `11% VAT` tax toggle), and $50:50$ split-screen pairing content-hugging (`hug`) glass cards—a frosted `Invoice Details` editor pane (`Client`, split 2-column `Issue Date` `Nov 24, 2026` | `Due Date` `Dec 08, 2026`, dynamic 3-column Line Item rows `[Description ~55% | Qty ~15% | Unit Price ~30%]` with a right-side `×` remove pill button, `Payment Notes`, and `Total Invoice Due (2 items)` summary well) beside a high-legibility white/slate A4 invoice preview (`finly.app/pay/FNL-2026-084` synced across both the A4 footer and payment-link glass card below).
  * Mobile: Full-pill `[ Edit Form | Live Preview ]` segmented toggle and `Send Invoice` CTA.
* **Clients (`06`):** Dedicated client receivables & billing view (`Active Clients (6)`) featuring active clients (`Northstar Studio`, `Meridian Labs`, `Serein Botanicals`, `Lumen Architecture`) paired with 3D client accessories, payment terms, and lifetime value (LTV) summaries—keeping client relationship & receivables tracking separate from ledger/tax category rules in `Settings`.

### 4.5 Financial Reports (`07`)

Distinct `8:4` + 2-column bento **Financial Reports View** (`Desktop 2872 Light / 3383 Dark`, plus Tablet/Mobile adaptations):

1. **Unified Reports Header & Controls:** Minimalist single-row header pairing the simplified `Financial Reports` `H1` title (matching the `Finly / Reports` breadcrumb) directly with right-aligned full-pill controls (`All Accounts ▾`, calendar-badged `FY 2026 · YTD ▾` `Pill / Fiscal Period Scope`, and `Export PDF / CSV ↓`)—removing redundant sub-navigation tabs to save vertical space and keep the export action unclipped.
2. **Asymmetric Hero Row (`8-Col + 4-Col`, `24px` gutter):**
   * *Left (`8-Col`):* `Income vs. Expenses` — timeframe-driven capsule chart (`+$40k` to `-$40k`) using `Control / Chart Timeframe Filter` (`1W | 1M | 3M | 6M | 1Y`) backed by `REPORTS_CAPSULE_SERIES`, keeping the active peak column highlighted (solid Sage Income capsule + hatched Slate Expense capsule + frosted lane + variance popover) across all ranges: `1Y` (`Jan`–`Dec`, `12-month income vs. expenses · Peak May 2026`, highlighting `May 2026` with `+$33,800` Income / `-$32,600` Expenses / `+$1,200 Net`), `1W` (`Mon`–`Sun`, `7-day income vs. expenses · Peak Thu`, highlighting `Thu` / `Thu · Nov 26`), `1M` (`Week 1`–`Week 4`, `30-day income vs. expenses · Peak Week 3`, highlighting `Week 3`), `3M` (3 months `Oct`–`Dec`, `3-month income vs. expenses · Peak Dec 2026`, highlighting `Dec`), and `6M` (6 months `Jul`–`Dec`, `6-month income vs. expenses · Peak Dec 2026`, highlighting `Dec`).
   * *Right (`4-Col`):* Stacked Financial Summary & Health Rail showing `Total Income · YTD 2026` (`+8.7%`), `Total Expenses · YTD 2026` (`-6.3%`), `Net Cashflow · YTD 2026` (`$55,624.85`, `+21.4%`), separated uniformly by 3 `Separator` hairline dividers (including between `Net Cashflow · YTD 2026` and **Cashflow & Tax Readiness**), and a full-width `20`-segment **Cashflow & Tax Readiness** progress bar (`76/100` Sage readout, `22px` segment height, `4px` segment gap, `4px` corner radius, and `--bg-glass-subtle` inactive segments matching `290px` rail content width).
3. **Bottom 2-Column Cashflow Bento Grid (`6 + 6`, `24px` gutter):**
   * *Card 1 (`Expense Allocation` — shadcn `Pie Chart - Donut`):* Implemented with shadcn `ChartContainer` + Recharts `PieChart` / `Pie` (`Sector` shape + centered SVG `Label`) and `ChartTooltip` (`216×216px` / `188×188px` compact dual-tone donut ring displaying `$28.1k` / `Total Spend` at rest) paired with 4 recessed glass category pill triggers (`Housing / Ops $11.8k · 42%`, `Software & Tools $7.3k · 26%`, `Tax Reserve $5.3k · 19%`, `Contractors $3.7k · 13%`) featuring synchronized hover/focus sector expansion, inactive slice dimming, dynamic center readout updates, Liquid Glass tooltips (`AllocationGlassTooltip` & Base UI `TooltipContent`), and single-line takeaway.
   * *Card 2 (`Forecast & Runway` — shadcn `Chart`):* Implemented with shadcn `ChartContainer` + Recharts `ComposedChart` (`Area` Sage income gradient fill, dashed `Line` Slate expense trajectory, `CartesianGrid`, `XAxis`, `ReferenceLine` focus guide, and `ChartTooltip` Liquid Glass forecast popover) filling the full trajectory plot above the `Dec–May` axis with default `"Apr"` focus markers, interactive hover tracking, floating `+21.4% projected` glass callout pill, and runway note (`9.4 months of runway if current client income stays steady.`).

### 4.6 Settings, Empty & Sync Recovery States (`08`, `09`, `10`)

* **Settings (`08`):** Simplified `Settings` `H1` (aligned with `Finly / Settings`) over a modular 4-card Bento grid in two content-hugging (`hug`) vertical columns (`Column / Workspaces` and `Column / Settings`), clearly distinguishing non-interactive dot status badges (`• Active`, `• Live FX`, `• Auto-Sync OS` in compact soft-sage pills) from clickable buttons/toggles (`Save Changes`, `Enabled`, `Replace Logo`, `Manage`, `Invite →`, `+ Add Category`): (1) `Workspace Profile & Currency` (workspace/tax form: `Northstar Studio (Business)`, `nadia.putri@studio.id`, `11% VAT · Prefix #FNL-2026-`, and primary currency pill selector), (2) `Role & Cashflow Automation` (3-card Role Preset selector with 3D icons: `Personal`, `Freelancer`, `MSME`, `Auto-Reserve 11% VAT Vault` with `Enabled`, `Auto Currency Conversion` with `0% Finly FX fee · Rate locked` and `• Live FX`, and `Spending Categories · 11% Tax Rules` + `+ Add Category`), (3) `Branding & Appearance` (`Finly` brand logo with `Replace Logo`, and `Appearance` `Light` / `Dark` switch with `• Auto-Sync OS` badge), and (4) `Security & Access` (4 identically aligned horizontal rows with `44px` 3D icons on the left and right-aligned pills: `Two-Factor Login` with `Icon 3D / Approved Stamp` + `• Active`, `Passkey & Touch ID` with `Manage`, `Auto-Post Paid Invoices to Ledger` with `Enabled`, and `Read-Only Bookkeeper Portal` with `Invite →`).
* **Empty State (`09`):** `Finly / Overview` breadcrumb (matching active `Dashboard` nav), `$0.00` KPI trio using neutral horizontal-dash (`—`) indicators instead of downward arrows on `0.0%` metrics, transaction-first `State / Empty Bento Card` hero (`Icon 3D / Glass Wallet`, `No transactions yet`, `+ Log First Entry` primary CTA wired to `03 Quick Entry`), and 3 categorical quick-start cards below (`Invoicing` → `Create Your First Invoice` / `Create Invoice →`, `Branding` → `Set Up Brand →`, `Runway` → `Set Runway Goal →`).
* **Sync Recovery State (`10`):** Hierarchical `Finly / Settings / Sync Status` breadcrumb, `State / Error Bento Card` hero with `Saved Offline` trust pills, `Offline Backup` metrics, plain recovery copy (`Your data is safe offline. Sign in again to restore automatic bank syncing.`), consistent `BCA Business Checking` account naming, clickable `Reconnect Bank →` (`Reconnect Bank` on Mobile) primary CTA, and an interactive `Sync Now` pill button on `Wise USD Account` (moving `Last synced 2m ago` into the account description text rather than styling it like a clickable pill).

---

## 5. Complete Live File Inventory (8 Pages)

| Page # | FigCraft Page Name | Contents & Dimensions | Screen / Board Count |
| --- | --- | --- | --- |
| **1** | `00_Cover_&_Presentation` | Showcase Slides `01–05` (`1600×1200px` 4:3) | 5 Showcase Slides |
| **2** | `01_Design_Tokens_&_Styles` | Visual Light & Dark Token Specification Boards (`1600×1626px`) | 2 Token Boards |
| **3** | `02_Brand_&_Icons` | Finly SVG Mark, Lockups, 24px Vector Icons & 24 Master 3D Icons (`1440×1398px`) | 1 Spec Board |
| **4** | `03_Components_Library` | Master Controls, Inputs, Select, Charts, Cards, Rows, Nav, Modals, Popovers & Detail Drawers (`114` Components + `12` Sets = `126` Assets) | 4 Library Boards |
| **5** | `04_Dashboard_&_Core_Screens` | Desktop `1440×1144px` Screens `01–10` + Interactive Overlays `01B`, `01C`, `01D`, `01E`, `02B`, `06B` (Light + Dark, with `1096×56px` Fixed Global Topbar) | **32 Screens** |
| **6** | `05_Auth_&_Onboarding_All_Devices` | Desktop (`1440×960`), Tablet (`768×1024`), Mobile (`375×812`) Flows `01–05` (Light + Dark) | **30 Screens** |
| **7** | `06_Tablet_Responsive_768px` | Tablet `768×1192px` Core App Screens `01–09` incl. Clients, Empty & Sync Recovery (Light + Dark, with `620×56px` Fixed Global Topbar) | **18 Screens** |
| **8** | `07_Mobile_Responsive_375px` | Mobile `375×812px` Core App Screens `01–10` + `01B` Notifications Sheet (Light + Dark, with `335×48px` Fixed Global Topbar) | **22 Screens** |
| **Total** | **Full Deliverable Matrix** | **102 App & Auth Screens (`51 Light + 51 Dark`) + 12 Showcase/Library/Token Boards** | **114 Top-Level Artboards** |

### 5.2 Companion Package & Exported Code/Asset Deliverables

| Folder / File | Purpose & Format | Sync Status |
| --- | --- | --- |
| `design-tokens/` | Exported DTCG 2025.10 JSON (`finly-tokens.dtcg.json`), FigCraft/REST JSON (`finly-tokens.variables.json`), CSS custom properties (`finly-tokens.css`), and Tailwind v4 `@theme` (`finly-tokens.tailwind.css`) across all 77 live variables (`Primitives`, `Semantic`, `Spacing & Radii`) | 100% Live Export |
| `prototype/` | Interactive multi-device HTML/CSS/JS prototype (`index.html`, `styles.css`, `app.js`) covering Auth Suite (`01–05`), all 10 Core Views + overlays, live Light/Dark switch, capsule charts, and plain-language UI copy | 1:1 Token-Synced |
| `finly_3d_icons/` | 36 Blender-rendered Liquid Glass icons (Blender source, `512px`/`1024px`/`2048px` alpha PNGs, `.glb`, `.obj`/`.fbx`); 24 core accessories embedded as master components on `02_Brand_&_Icons` | Production Ready |
| `finly_3d_charts/` | 3 bespoke Blender 3D chart renders (Liquid Glass Hero, Matte Clay Bento, Crystal Monolith Dark) in `1600×1000` alpha PNGs & `.glb` | Optional Marketing / Hero Assets |
| `Finly_Architecture_&_Workflows.figcraft` | Companion FigCraft system architecture, flow diagrams, and UX journeys | Reference Kit |
| `Finly_Brand_Logo.svg` | Master vector SVG (`40×40px`) brand mark | Production Ready |

---

## 6. UI Design System, Variables & Glass Styles

### 6.1 Strict 2-Color & Ultra-Transparent Liquid Glass Variables (`Semantic`)

All colors are bound in **Variables** (`Primitives` $\rightarrow$ `Semantic` with `Light` and `Dark` modes):

| Category | Semantic Token | Light Mode Value | Dark Mode Value | Role & Material Spec |
| --- | --- | --- | --- | --- |
| **Canvas** | `bg/canvas-base` | `#EFF2EF` (`100%`) | `#0F1312` (`100%`) | Alabaster / Obsidian base canvas beneath translucent glass |
| **Glow Orbs** | `bg/canvas-glow` | `#8BB8A5` (`27.8%`) | `#8BB8A5` (`18.0%`) | Ambient Calm Eucalyptus Sage light diffusion orb |
| **Glow Orbs** | `bg/canvas-glow-slate` | Slate (`10.2%`) | Slate (`14.9%`) | Ambient Deep Slate depth orb pairing behind transparent cards |
| **Liquid Glass** | `bg/glass-surface` | `#FCFDFC` (`35.0%`) | `#181C1B` (`35.0%`) | Primary bento card & sidebar fill (`35%` fill opacity / fluid glass, Blur `35px`) |
| **Liquid Glass** | `bg/glass-elevated` | `#FFFFFF` (`35.0%`) | `#1C211F` (`35.0%`) | Floating docks, topbar, controls & drawers (`35%` fill opacity / fluid glass, Blur `35px`) |
| **Glass Popover** | `bg/glass-popover` | `#FFFFFF` (`35.0%`) | `#161B19` (`35.0%`) | Fluid glass scrim for modals, notification dropdowns & workspace switchers (`VariableID:77`, Blur `35px`) |
| **Liquid Glass** | `bg/glass-subtle` | `#E8ECE9` (`35.0%`) | `#2A312F` (`35.0%`) | Wells, subtle inputs, filter chips & segmented pill tracks (`35%` fill opacity / fluid glass, Blur `35px`) |
| **Specular Rim** | `border/glass-rim-start` | `#FFFFFF` (`65.1%`) | `#FFFFFF` (`18.0%`) | Top-left $1\text{px}$ refractive specular rim gradient start |
| **Specular Rim** | `border/glass-rim-end` | `#FFFFFF` (`14.9%`) | `#FFFFFF` (`3.9%`) | Bottom-right $1\text{px}$ refractive specular rim gradient end |
| **Structural Border** | `border/subtle` | `#18201D` (`7.8%`) | `#EFF3F1` (`10.2%`) | Hairline dividers, inactive track borders & active chart lane rims |
| **Input Outlines** | `border/input-default` | `#18201D` (`14.0%`) | `#EFF3F1` (`15.0%`) | Crisp $1\text{px inside}$ outline on Default/Filled fields, Search Pill & Empty/Filled OTP cells |
| **Input Outlines** | `border/input-hover` | `#3D6B58` (`42.0%`) | `#8BB8A5` (`42.0%`) | Calm Sage $1\text{px inside}$ hover border cue |
| **Input Outlines** | `border/input-error` | `#18201D` (`52.0%`) | `#EFF3F1` (`55.0%`) | Balanced 2-color validation outline (`1.5px inside`) & dashed dropzone outline (`1px`, `[5,4]`) |
| **Input Outlines** | `border/input-disabled` | `#18201D` (`6.0%`) | `#EFF3F1` (`7.0%`) | Subtle $1\text{px inside}$ hairline bounding disabled inputs |
| **Ink** | `text/primary` | `#18201D` | `#EFF3F1` | High-contrast ink for headings & tabular KPI numerals (`100%` opacity) |
| **Ink** | `text/secondary` | `#4E5A56` | `#A2AEA9` | Secondary labels & metadata |
| **Ink** | `text/muted` | `#7D8985` | `#6D7975` | Placeholders, disabled text & axis ticks |
| **Brand Accent** | `brand/primary` | `#3D6B58` | `#8BB8A5` | Primary pills, `1.5px` Focus-Visible input border, FABs & active highlights |
| **Brand Accent** | `brand/primary-hover` | `#325848` | `#9EC6B5` | Hover state for primary interactive pills |
| **Brand Contrast** | `brand/on-primary` | `#FCFDFC` | `#18201D` | Text & icons inside Calm Sage primary buttons |
| **Brand Tint** | `brand/glass-tint` | `#3D6B58` (`12.2%`) | `#8BB8A5` (`16.1%`) | Active sidebar nav pill & positive capsule fill |
| **Brand Link** | `brand/text-link` | `#345E4D` | `#8BB8A5` | Inline action links & active month labels |
| **Status** | `status/positive-text` | `#2E664F` | `#8BB8A5` | `+` Income numerals, *Paid* status & strength meter label |
| **Status** | `status/positive-glass` | `#3D6B58` (`12.2%`) | `#8BB8A5` (`16.1%`) | Translucent Sage status pill fill |
| **Status** | `status/neutral-glass` | `#18201D` (`7.8%`) | `#EFF3F1` (`12.2%`) | Expense capsule fill & neutral/overdue badge fill |
| **Elevation** | `shadow/card` | `#18201D` (`3.9%`) | `#000000` (`23.9%`) | Soft ambient drop shadow behind floating glass surfaces |
| **Elevation** | `shadow/dock-highlight` | `#FFFFFF` (`54.9%`) | `#FFFFFF` (`16.1%`) | Crisp $1\text{px}$ top inner highlight on floating docks & popovers |

### 6.2 2-Color Duotone Chart Palette

* `chart/income`: `#3D6B58` (Light) / `#8BB8A5` (Dark) — Active positive capsule fill & primary donut slice (`chart/category-1`).
* `chart/income-fade`: `0%` bottom fade gradient stop (`S:5`).
* `chart/expense`: `#18201D` at `65.1%` (Light) / `#EFF3F1` at `58.0%` (Dark) — Active hatched expense capsule fill & slate series marker.
* `chart/category-2..4`: Sage `54.9%`, Slate `65.1%` / `60.0%`, Slate `27.8%` / `25.9%`.

### 6.3 Typography Scale & Effect Styles

* **Type Styles (`S:6`–`S:16`):** *Plus Jakarta Sans* for `Display/KPI Hero` (`32px SemiBold tnum`), `Display/KPI Card` (`28px SemiBold tnum`), `Heading/H1` (`30px SemiBold`), `Heading/H2` (`22px SemiBold`), `Heading/H3` (`18px SemiBold`), and `Brand/Wordmark` (`20px SemiBold -0.03em`); *Inter* for `Body/Large` (`15px`), `Body/Regular` (`14px`), `Body/Small` (`12px`), `Label/Pill` (`13px SemiBold`), and `Numeric/Table Amount` (`14px SemiBold tnum`).
* **Effect & Paint Styles (`S:1`–`S:4`):** `Glass/Card Surface (Blur 35)` (`S:1`), `Glass/Floating Dock & Popover (Blur 35)` (`S:2`), `Glass/Drawer & Modal Overlay (Blur 35)` (`S:3`), `Glass/Specular Rim` (`S:4`).

### 6.4 Whitespace & Corner Radii (`Spacing & Radii` Collection)

* **Grid & Gutters:** `8px` spatial unit; `40px` Desktop canvas margin; `24px` bento gutters on Desktop (`20px` Tablet, `16px` Mobile); `28px–32px` Desktop bento card padding (`24px` Tablet, `20px` Mobile).
* **Corner Radius Scale:**
  * Bento Cards, Sidebar, Drawers & Auth Showcase Containers: `28px–32px`
  * Inner Glass Wells (`Well / Hero Numeric Input`, `Tooltip` Popovers, A4 Sheet, `Dropzone`): `20px–24px`
  * Frosted Inputs & OTP Cells: `16px`
  * Buttons, Search Pill, Segmented Pills, Filter Chips, Status Badges, Trust Pills & Mobile Dock: `9999px`

---

## 7. Multi-Device Responsive Matrix

| Specification | Desktop ($\ge 1024\text{px}$) | Tablet (`768px`) | Mobile (`375px`) |
| --- | --- | --- | --- |
| **App Frame Dimensions** | `1440×1144px` | `768×1192px` | `375×812px` |
| **Auth Frame Dimensions** | `1440×960px` | `768×1024px` | `375×812px` |
| **Fixed Global Topbar** | `1096×56px` Liquid Glass Pill (Breadcrumb \| `44×44` Bell + `44×44` Theme) | `620×56px` Liquid Glass Pill (Breadcrumb \| `44×44` Bell + `44×44` Theme) | `335×48px` Liquid Glass Pill (Breadcrumb \| `36×36` Bell + `36×36` Theme) |
| **Navigation Chrome** | Floating `256px` Glass Sidebar (`1080px` H) | Floating `80px` Glass Icon Rail (`1136px` H) | Floating `335×64px` Pill Dock + centered `+` FAB |
| **Auth Layout** | `45:55` Split-Screen (Form + `32px` Bento Showcase) | Centered `480px` Elevated `32px` Glass Card + Trust Pill | Centered `335px` Elevated `28px` Glass Card + Trust Pill |
| **Input & Control Polish** | Single-line `inside` strokes (`clip: false`), no overhang halos | Touch-friendly `44px+` controls | Full-width `335px`/`295px` fields & `48×56px` OTP grid |

---

## 8. Frontend Tech Stack & Engineering Architecture (Frontend Only)

> **Scope Boundary:** The application layer is **strictly frontend-only** (client-side SPA with local/mocked state and zero backend/server dependencies).
>
> **Engineering & Quality Mandate:** THE FOLDER STRUCTURE MUST BE PROFESSIONAL, EASY TO READ, EASY TO UNDERSTAND, AND WELL-ORGANIZED; THE CODE MUST BE CLEAN, READABLE, EASY TO MAINTAIN, EASY TO READ, WELL-ORGANIZED, PROFESSIONAL, OPTIMAL, AND SECURE; AND THE CODE MUST BE PIXEL-PERFECT WITH THE DESIGN. THERE MUST BE NO OMISSIONS AND NO ERRORS.

| Layer | Technology | Role in Finly |
| --- | --- | --- |
| **UI Framework** | **React** | Declarative, component-driven implementation of Finly's atomic UI library, bento grids, interactive charts, drawers, and Light/Dark theme switching. |
| **Routing** | **React Router** | Client-side navigation across Gatekeeper auth/onboarding flows (`01–05`) and the 5 core app modules (`Dashboard`, `Transactions`, `Invoices`, `Reports`, `Settings`) plus Empty & Sync Recovery states. |
| **Language** | **TypeScript** | Strict static typing for financial domain entities (transactions, invoices, clients, workspaces, KPI summaries), component variants, and token/theme contracts. |
| **UI Components & Charts** | **shadcn/ui (`@base-ui/react`) + Recharts** | Accessible Base UI primitives (`Button`, `Dialog`, `Drawer`, `Input`, `Popover`, `Select`, `Separator`, `Sheet`, `Tooltip`, etc.) and shadcn `ChartContainer` / `ChartTooltip` wrappers powering the 12-month capsule bars, `Expense Allocation` Pie Chart Donut, and `Forecast & Runway` dual-trajectory charts. |
| **Styling** | **Tailwind CSS** | Utility-first styling integrated directly in `app/styles/style.css` (`@theme` and Light/Dark CSS variables) for the 2-color palette, `35%` fluid glass opacity, `35px` backdrop blur, specular rims, `28px–32px` bento radii, and `9999px` pill controls (including `brand/primary` active state on `Expense` / `Income` segmented tabs). |
| **Build Tool** | **Vite** | Fast local development server (HMR), asset bundling (`public/icons/3d/`, `public/brand-mark.svg`), and optimized client + SSR production builds. |
| **Animation** | **Motion** | Smooth, physics-driven transitions for frosted slide-over drawers (`440px`/`460px`), mobile bottom sheets, `820px` Upgrade Pro modal, floating popovers, segmented pill indicators, and bento/chart reveals. |
| **Lint & Format** | **Biome** | Unified, fast code formatting and linting (`biome check`) enforcing consistent TypeScript, React JSX, and stylesheet standards across the frontend codebase. |
| **Unit Testing** | **Vitest** | Fast Vite-native unit and client-state test runner verifying financial math, currency/semantic formatting, ledger & invoice workflows, CSV export, auth validation, and multi-workspace `localStorage` isolation. |

### 8.1 Project Folder Architecture (`finly-app`)

```text
finly-app/
├── public/
│   ├── brand-mark.svg
│   ├── favicon.ico
│   └── icons/3d/                     # 24 served 3D Liquid Glass PNG icons
├── app/
│   ├── components/
│   │   ├── brand.tsx                 # Icon3D, FinlyLogoMark, FinlyLogoLockup, StatusPill, AmbientBackdrop
│   │   ├── ui/                       # shadcn/ui Base UI components, chart.tsx, material-symbol.tsx
│   │   ├── charts/                   # cashflow-overview-chart, expense-allocation-donut, expense-breakdown-chart, forecast-runway-chart
│   │   ├── drawers/                  # client-detail-drawer, quick-entry-drawer, transaction-detail-drawer
│   │   ├── modals/                   # upgrade-pro-modal
│   │   └── navigation/               # account-menu, notifications-menu, workspace-switcher
│   ├── hooks/
│   │   └── use-mobile.ts
│   ├── layouts/
│   │   ├── app-layout.tsx            # Fixed Topbar, Sidebar, Tablet Rail, Mobile Dock
│   │   └── auth-layout.tsx           # AuthSplitLayout, AuthCenteredLayout, PasswordStrengthMeter
│   ├── lib/
│   │   ├── workflows/                # ledger-pagination.ts (CursorPage contract)
│   │   ├── finly-context.tsx         # WorkspaceContext, ThemeProvider & Finly state actions
│   │   ├── finly-data.ts             # Domain types, formatters & seed datasets
│   │   └── utils.ts
│   ├── routes/                       # Route Entry Points (React Router v8 Framework Mode)
│   │   ├── auth.*.tsx                # sign-in, sign-up, verify-otp, reset-password, onboarding
│   │   ├── dashboard.tsx             # / (Overview Dashboard)
│   │   ├── transactions.tsx          # /transactions
│   │   ├── invoices.tsx              # /invoices
│   │   ├── invoice-builder.tsx       # /invoices/builder
│   │   ├── clients.tsx               # /clients
│   │   ├── analytics.tsx             # /analytics (Financial Reports)
│   │   ├── settings.tsx              # /settings
│   │   ├── empty.tsx                 # /empty
│   │   ├── sync.tsx                  # /sync
│   │   ├── not-found.tsx
│   │   └── well-known-devtools.ts
│   ├── styles/                       # Stylesheet Global & Custom Utilities
│   │   └── style.css
│   ├── root.tsx
│   └── routes.ts
├── tests/                            # Unit Testing (Vitest)
│   └── unit/
│       └── workflows/
│           └── ledger-filtering.test.ts
└── ...config files                   # package.json, tsconfig.json, vite.config.ts, react-router.config.ts, biome.json, vitest.config.ts
```

### 8.2 Unit Testing Specification & Coverage Matrix (Vitest)

All pure business logic, formatters, validators, serializers, and client-side state stores must have deterministic unit test coverage in **Vitest** with zero skipped assertions:

1. **Net Cashflow & Margin:** Validates net cashflow totals (`inflow - outflow`), net profit margin percentages (including zero-income/divide-by-zero edge cases), MoM delta percentages, variance (`actual - baseline`), and runway month calculations (`availableCash / monthlyBurn`).
2. **Automatic Tax & Reserve Calculation:** Verifies `11% VAT` reserve calculations (`Auto-Reserve 11% VAT Vault`), invoice line-item subtotal/tax/grand-total rounding, tax toggle enable/disable behavior, and separation of reserved tax funds from spendable operating cash.
3. **Chart, Forecast & Readiness Metrics:** Validates 12-month `Cashflow Overview` & `Income vs. Expenses` capsule series aggregation, `Expense Breakdown` / `Expense Allocation` category shares summing to `100%`, 6-month forecast projections & variance deltas, and the **Cashflow & Tax Readiness** score (`0–100`, e.g., `76/100`).
4. **4-Currency & FX Formatter:** Verifies locale-accurate formatting, symbol placement, decimal precision, and tabular numeric consistency across **`USD $`**, **`IDR Rp`** (zero-decimal/thousand-separator rules), **`EUR €`**, and **`GBP £`**, plus currency conversion & transparent FX fee/rate helpers.
5. **Non-Color Semantic Signs:** Enforces explicit non-color indicators (`+` / `-` prefixes on inflows/outflows, directional delta arrows, neutral/positive status labels, and validation error strings) independent of hue.
6. **Ledger Filtering, Search & Cursor Pagination:** Verifies case-insensitive search queries, type filter pills (`All`, `+ Income`, `- Expenses`), payment method filters (`Bank Transfer`, `Card`, `E-Wallet`), fiscal period scoping (`November 2026`, `FY 2026 · YTD`), composite keyset cursor pagination (`(createdAt, id)` tie-breaking ordered `DESC`, `limit + 1` `hasMore` detection without `COUNT(*)`, `CursorPage<T>` contract), zero duplicate/skipped rows during simulated live inserts/deletes, and incremental `"Load More"` batch appending.
7. **Invoice Pipeline & Auto-Numbering:** Validates pipeline status transitions and filtering (`All`, `Paid`, `Pending`, `Overdue`, `Draft`), overdue detection against due dates, receivables aging/collection totals, and sequential `#FNL-YYYY-NNN` auto-numbering (e.g., `#FNL-2026-084` $\rightarrow$ `#FNL-2026-085`).
8. **CSV Export Generator:** Verifies RFC-4180-compliant CSV output for `Export PDF / CSV ↓`, column header accuracy, proper quoting/escaping of commas, quotes, and newlines, and UTF-8 / formula-injection sanitization.
9. **Authentication & Input Validation (Auth & Onboarding):** Validates email format checks, `Control / Password Strength Meter` tiers (weak/fair/good/strong scoring, e.g., `Finly2026Sage` $\rightarrow$ `Good · Add a symbol for Strong`), password confirmation matching, 6-digit `Input / OTP Cell` validation & timer expiry (`00:45`), and workspace role/name onboarding constraints.
10. **Local State & Multi-Workspace Isolation (Workspace Switching, Quick Entry & `localStorage` Sync):** Verifies strict data isolation when switching between workspaces (*Northstar Studio*, *Nadia Freelance*, *Personal Vault*), Quick Entry (`03`) create/edit/delete parity with Transaction Details (`02B`), automatic posting of paid invoices, and resilient `localStorage` serialization, hydration, and corrupted-storage fallback.

### 8.3 Recommended Test File Structure (Using Vitest)

```text
tests/
└── unit/
    ├── finance/
    │   ├── cashflow-margin.test.ts          # Net cashflow, margins, runway, and 11% VAT calculations
    │   ├── tax-vat.test.ts                  # Automatic 11% VAT reserve & invoice tax rules
    │   └── chart-readiness-metrics.test.ts  # 12-month capsule data, category allocation & readiness score
    ├── formatting/
    │   ├── currency-formatter.test.ts       # USD ($), IDR (Rp), EUR (€), GBP (£) & FX formatting
    │   └── semantic-signs.test.ts           # +/- signs, directional deltas & non-color labels
    ├── workflows/
    │   ├── ledger-filtering.test.ts         # Transaction filters, search query & cursor-based Load More pagination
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

1. **Zero Missing Fonts & Zero Orphaned Instances:** Verified `text.missingFonts = []` (100% open-source *Plus Jakarta Sans* & *Inter*) and `node.find {orphaned: true} = 0` across `126` library assets (`114` Components + `12` Component Sets).
2. **Zero Unnamed Containers & Clean Token Bindings:** Verified zero default `"Frame ..."` layer names, unified `Icon / Plus` (`2.0px`) across Desktop/Tablet/Mobile, centered sidebar chevron alignment, and `token.hardcoded-color = 0` after binding all paper-invoice, logo-mark, and status-dot tokens.
3. **Linked Components & Clean Light/Dark Overrides:** Master components in `02_Brand_&_Icons` and `03_Components_Library` remain cleanly bound across all screens; zero unbound white fills (`0`) or unbound dark text (`0`) on Dark Mode screens.
4. **Input, Chart & Clipping Hygiene:** Input variants use `clip: false` with single concentric `inside` outlines; `Chart / Cashflow Overview` uses pure nested Auto Layout; `type.weight = 0` across KPI numerals; real layout clipping resolved (`Library / 02` row container & `02_Brand_&_Icons` 3D header).
5. **Plain, Realistic Copywriting:** Zero *Lorem Ipsum* and zero leaked internal jargon (`2-Color`, `Liquid Glass`, `A4`, `OAuth`, `Inspector`, `Asymmetric`, `Unlock AI`) across Pages `03–07` and `prototype/` after the copywriting audit; realistic data (`Nadia Putri`, `nadia.putri@studio.id`, `Northstar Studio`, `Meridian Labs`, `Serein Botanicals`, `#FNL-2026-084`).
6. **WCAG 2.1 AA Contrast & Micro-Type Compliance:** Verified `color.contrast = 0` and `type.too-small = 0` (`11px` minimum floor enforced across badges, eyebrows, and captions) across all `114` artboards via `design.audit` (`scope: "document"`).
7. **Interactive Click-Prototype & Export Parity:** Verified end-to-end FigCraft click navigation (`Finly Desktop App (Light)` and `Auth & Onboarding (Light)` — including sidebar `Card / User Pill` → `01E` Account Menu (`State=Logged In`) → `My Profile` → `08 Settings`, `Log Out` → `01 Sign In`, and `State=Logged Out` → `Log In` → `01 Sign In`), 1:1 token alignment with `design-tokens/` & `prototype/styles.css`, and field parity between `New Transaction` and `Transaction Details`.
8. **Fixed Global Topbar & Breadcrumb Parity:** All `72` core app screens across `04_Dashboard_&_Core_Screens` (`32`), `06_Tablet_Responsive_768px` (`18`), and `07_Mobile_Responsive_375px` (`22`) enforce `1:1` sticky `Top Bar / Global Fixed Header` chrome (`0` missing Breadcrumb, Bell+Dot, or Theme toggle; `0` duplicate inline topbar utility icons; `0` layout overflow).
9. **Frontend Build, Unit Tests & Code Hygiene:** TypeScript type-checking, Vite static production build, `biome check` lint/format verification, and `vitest run` unit test suite (all 10 coverage domains) pass cleanly for the frontend-only React + Tailwind CSS implementation.