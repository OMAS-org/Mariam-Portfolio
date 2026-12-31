# Phase 0: Workspace Audit & Handoff Integration Planning

**Date:** 2026-12-31  
**Main Workspace:** `D:\Mariam-Portfolio`  
**Owner Handoff:** `D:\Mariam-Portfolio-Handoff\Mariam-Portfolio`  
**Audit Mode:** Read-only inspection (no source files, dependencies, or handoff files modified)

---

## 1. Existing Workspace Architecture

`D:\Mariam-Portfolio` contains two coexisting layers:

1. **Next.js 15 App Router + TypeScript Production Application (Active Target):**
   - `app/layout.tsx`, `app/portfolio.css`, `app/admin.css`, `css/tokens.css`
   - Public route group: `app/(public)/page.tsx` rendering `components/portfolio/PortfolioShell.tsx` (`SvgSprite`, `BinaryIntro`, `AmbientBackground`, `Navbar`, `CustomCursor`, `AnalyticsTracker`, `HeroSection`, `AboutSection`, `SkillsSection`, `ProjectsSection`, `TimelineSection`, `ContactSection`, `FooterSection`, `BackToTop`, `FramedImage`)
   - Admin route group: `app/(admin)/admin/login/page.tsx` and protected routes under `app/(admin)/admin/(protected)/` (`dashboard`, `projects`, `content`, `analytics`, `settings`) guarded by `middleware.ts` and `lib/supabase/auth.ts` (`requireAdmin()`)
   - API routes: `app/api/analytics/route.ts` and `app/api/admin/{content,framing,projects,projects/[id],upload}/route.ts`
   - Data & Supabase layer: `types/database.ts`, `lib/supabase/{env,client,server,auth,storage}.ts`, `lib/data/{defaults,portfolio}.ts`, `lib/validation/schemas.ts`, `lib/analytics/queries.ts`, `supabase/migrations/001_initial_schema.sql`
2. **Legacy Static & Design-Preview Artifacts (Preserved Reference):**
   - Approved static design preview: `design-preview.html`, `css/design-preview.css`, `js/design-preview.js`
   - Earlier static scaffold: `index.html`, `css/{base,layout,components,responsive,utilities}.css`, `js/{main,projects}.js`, `js/components/project-card.js`, `js/controllers/*`, `data/projects.json`
   - Planning & collection workspace: `Day-06/`, `docs/final-project/`, `content/`, `assets/portfolio-content/`
3. **Git State (Read-Only Check):**
   - Branch: `main` tracking `origin/main` (`https://github.com/EngOmarAbd-Elaziz/Mariam-Portfolio.git`)
   - Latest commit: `6a7d7c2 deleting unused file`

---

## 2. Existing Implementation Status

### Completed Features
- Next.js 15 App Router + strict TypeScript migration with zero Tailwind (uses `css/tokens.css` + `app/portfolio.css` + `app/admin.css`).
- Binary/Matrix-inspired `<dialog>` intro (`BinaryIntro.tsx`) appearing on every fresh page load with no Skip/Replay buttons and `Escape` blocked.
- Reference-led floating glass pill `Navbar` morphing to a vertical right-edge icon rail on scroll (`> 150px`), plus mobile menu and Light/Dark theme toggle.
- Interactive `AmbientBackground` canvas, fine-pointer `CustomCursor` (rendered above `#intro` and main document), and custom scrollbar.
- `HeroSection`, `AboutSection`, `SkillsSection` (3 continuous horizontal carousels), `ProjectsSection` (featured/standard/archive + GitHub CTA), `TimelineSection` (conditional), `ContactSection` (direct links, no contact form), `FooterSection`, `BackToTop`.
- Supabase SQL migration (`001_initial_schema.sql`), typed clients, Zod validation, `FrameEditor` (Pointer Events, clamped pan/zoom, independent Desktop/Mobile), Recharts `AnalyticsCharts`, and Admin CRUD/CMS UI.
- Verified passing `tsc --noEmit`, `eslint .`, and `next build` in Phase 1.

### Incomplete / Unconfigured Features & Technical Debt
- **Remote Supabase not connected:** `.env.local` is absent; public app currently falls back to `DEFAULT_PORTFOLIO_CONTENT` and `projects: []` (`[CONTENT NEEDED]` placeholders).
- **Placeholder content in `lib/data/defaults.ts`:** Contains no real projects, skills, bio, social URLs, portrait, or CV yet.
- **No Certificates section in public UI:** The handoff provides 24 certificate files (`content/certificates.md`) and `content/06-experience-and-education.md` references them, whereas the current Next.js public UI has no dedicated Certificates display or link rendering inside `TimelineSection` (even though `TimelineEntry.link` exists in `types/database.ts`, `TimelineSection.tsx` does not render `entry.link`).
- **Skills carousel count:** `DEFAULT_PORTFOLIO_CONTENT.skills.groups` defines 3 groups (`left`, `right`, `left slow`), whereas the handoff (`content/04-skills.md`) provides **4** skill groups (`Programming & Web`, `Backend & Databases`, `Testing & Tools`, `AI & CS Concepts`).
- **Project card description & external reference:** `ProjectsSection.tsx` intentionally omits long descriptions on cards, and `ProjectActions` combines `live_demo_url || external_url` into one button. In `finora.md`, both `Repository` and `External reference` (`Dashboard.png`) are listed, while `Live demo` is not provided.
- **Legacy static files:** `index.html`, `js/`, and `data/projects.json` remain alongside `app/` for reference; they should not be confused with the active Next.js production app.

---

## 3. Handoff Content Inventory

### Confirmed Information (Owner-Supplied in Handoff)
- **Identity & Study:** Short name `Mariam`; full name in handoff `Mariam Sayed Ramadan` (see Section 5 on branding distinction); study start `2024`, expected graduation `June 2028`, availability `Open to Internships`, university `Cairo University`.
- **Verified Public URLs:**
  - GitHub: `https://github.com/mariem-sayed145`
  - LinkedIn: `https://www.linkedin.com/in/mariem-sayed/`
  - Public Email: `mariemsayedr33@gmail.com`
  - Project Repositories (5):
    1. `FINORA`: `https://github.com/mariem-sayed145/FINORA`
    2. `GM — Girls Market`: `https://github.com/mariem-sayed145/GM-Girls-Market-`
    3. `Budget Tracker`: `https://github.com/mariem-sayed145/Budget_Project`
    4. `RAG Chatbot`: `https://github.com/mariem-sayed145/RAG_CHATBOT`
    5. `Shopping App`: `https://github.com/mariem-sayed145/Shopping_App`
- **Omitted by Owner:** `Linktree` (not provided; omit), other professional links (not provided).
- **Approved Downloadable Documents:**
  - Two-page CV PDF in `assets/portfolio-content/documents/` — **public download explicitly approved** by owner in `02-hero-content.md`, `07-contact-and-social-links.md`, and `09-content-review-checklist.md`.
- **Drafted Copy (Needs Owner Review):** Hero title/rotator/supporting text (`02`), About lead/intro/interests (`03`), Skills in 4 groups (`04`), Timeline entries (`06`), Intro/Footer/Metadata (`08`).

### Pending Owner Confirmation / Missing Data
- Exact degree wording (`B.Sc. in Computer Science and Artificial Intelligence` per CV vs. confirmation).
- Final English copy review across Hero, About, Footer, and Metadata.
- Individual proficiency confirmation for Skills (handoff notes project stacks may include teammate tools).
- **Project roles and years:** All 7 project records have `Year: PENDING` and `Role: PENDING` (or team member without individual breakdown).
- **English Teaching Assistant organization:** Listed as `Organization: PENDING` in `06-experience-and-education.md`.
- **Missing Project Record File:** `content/05-projects.md` links to `projects/event-venue-management.md` (#7 `Premium Event & Venue Management System`), but **that file does not exist** in `D:\Mariam-Portfolio-Handoff\Mariam-Portfolio\content\projects\`.
- **Missing Project Images:** No screenshots exist for `RAG Chatbot` (optional), `Shopping App` (archive), `HAKAMDAR` (archive), or `Premium Event & Venue Management System` (archive).
- **Certificate issuer verification:** 5 Coursera verification URLs are transcribed in `certificates.md` but noted as not yet verified online; several PNG certificates do not show completion dates.

---

## 4. Asset Inventory (`D:\Mariam-Portfolio-Handoff\Mariam-Portfolio\assets\portfolio-content\`)

| Category | File(s) | Format | Dimensions | Size | Status / Notes |
|---|---|---|---|---|---|
| **Profile** | `profile/portrait.webp` | WebP (`VP8 `) | `800 × 1000` (`4:5`) | `67.3 KB` | Matches `4:5` Hero plate spec; alt text provided in `02` |
| **Projects** | `projects/finora-dashboard.webp` | WebP (`VP8 `) | `1906 × 906` (`~2.10:1`) | `99.6 KB` | From repo `Documentation/Presentation/Dashboard.png` |
| **Projects** | `projects/girls-market-storefront.webp` | WebP (`VP8 `) | `1852 × 760` (`~2.44:1`) | `74.9 KB` | Owner-supplied desktop screenshot |
| **Projects** | `projects/budget-tracker-dashboard.webp` | WebP (`VP8 `) | `1208 × 1371` (`~0.88:1`) | `81.1 KB` | Fictional local demo data; portrait-tall aspect ratio |
| **Documents** | `documents/Mariam_Sayed_Ramadan_CV (1).pdf` | PDF (2 pages) | N/A | `84.4 KB` | **Filename mismatch** vs. docs (`Mariam-Sayed-Ramadan-CV.pdf`) |
| **Branding** | `branding/msr-icon.{svg,png}`, `msr-wordmark-{light,dark}.{svg,png}`, `logo-preview.png` | SVG & PNG | `1024×1024` icon; `2200×480` wordmarks; `1400×700` preview | `1–160.3 KB` | New MSR branding assets; confirm usage vs. `#mark-mariam` |
| **Certificates** | 24 files in `certificates/` (19 `.png`, 5 `.pdf`) | PNG & PDF | `712×496` to `1287×994` | `112.8 KB–1138 KB` | `star-union-ai-workshop.png` is `1138 KB`; indexed in `certificates.md` |
| **Logos / Other** | `logos/`, `other/og-preview.png` | — | — | — | Not supplied (optional) |

---

## 5. Content Inconsistencies & Blockers

1. **Branding Name Distinction (`Mariam Sayed` vs. `Mariam Sayed Ramadan`):**
   - Existing approved design & preview (`AGENTS.md`, `design-preview.html`, `app/layout.tsx`, `DEFAULT_PORTFOLIO_CONTENT`) use **`Mariam Sayed`**.
   - Handoff documents (`01`, `02`, `03`, `08`, CV) use **`Mariam Sayed Ramadan`** (and MSR branding).
   - **Action:** Documented here without silently overwriting `Mariam Sayed`. Owner must confirm whether public display uses `Mariam Sayed` (matching approved design) or `Mariam Sayed Ramadan`.
2. **Faculty Name Discrepancy:**
   - Existing codebase uses `Faculty of Computers and Artificial Intelligence, Cairo University`.
   - `01-personal-information.md` notes the CV says `Faculty of Computers and Information`, while `06` and `README.md` align with Cairo University's directory: `Faculty of Computers and Artificial Intelligence`.
   - **Action:** Keep `Faculty of Computers and Artificial Intelligence` unless owner directs otherwise.
3. **CV Filename Mismatch:**
   - Handoff Markdown (`02`, `07`, `asset-manifest.md`, `README.md`) references `assets/portfolio-content/documents/Mariam-Sayed-Ramadan-CV.pdf`.
   - Actual file on disk is `assets/portfolio-content/documents/Mariam_Sayed_Ramadan_CV (1).pdf`.
   - **Action:** Normalize filename to `Mariam-Sayed-Ramadan-CV.pdf` when copying to `public/` or uploading to Supabase Storage.
4. **Missing Project File (`event-venue-management.md`):**
   - Referenced in `content/05-projects.md` (#7) but missing from `content/projects/`.
5. **Pending Required Metadata:**
   - Project `year` and `role` are `PENDING` across all 7 projects.
   - English Teaching Assistant `organization` is `PENDING` in `06-experience-and-education.md`.
6. **FINORA External Reference vs. Live Demo:**
   - `finora.md` lists `External reference` pointing to a GitHub `Dashboard.png` URL, while `Live demo` is `Not provided`. `ProjectsSection.tsx` should only render `External Link` if owner wants that image link exposed, or hide it if only `Repository` should show.

---

## 6. Design Compliance Assessment

| Approved Decision | Current Next.js App | Handoff Alignment | Notes |
|---|---|---|---|
| Binary/Matrix intro (every load, no Skip/Replay, no Esc) | Compliant (`BinaryIntro.tsx`) | Aligned (`08` suggests brand/title) | Keep `Escape` blocked and auto-open on every load |
| Mariam Sayed branding | Compliant (`Mariam Sayed`) | **Needs decision** (`Mariam Sayed` vs. `Mariam Sayed Ramadan`, MSR logo) | Preserve `Mariam Sayed` unless owner approves change |
| Reference-inspired Navbar + Light/Dark theme | Compliant (`Navbar.tsx`) | Aligned | Ensure timeline nav link visibility matches `timeline.enabled` |
| Interactive background, custom cursor, scrollbar | Compliant | Aligned | Preserved as-is |
| Animated skills carousels | 3 groups supported | 4 groups in `04-skills.md` | `SkillsSection.tsx` maps `skills.groups` dynamically; supports 4 groups cleanly |
| Project cards (screenshot + only available actions) | Compliant (`ProjectsSection.tsx`) | Aligned (`FINORA`, `GM`, `Budget Tracker` have screenshots; others use neutral placeholder) | `budget-tracker-dashboard.webp` (`1208×1371`) needs `FrameEditor` or `object-cover` framing for `16:10` |
| Hero links (GitHub, LinkedIn) & Public CV | Compliant (`HeroSection.tsx`) | Aligned (Linktree omitted; CV approved) | Omit Linktree cleanly when `null` |
| Final GitHub CTA | Compliant (`ProjectsSection.tsx`) | Aligned (`https://github.com/mariem-sayed145`) | — |
| No age/nationality, no contact form | Compliant | Compliant | Handoff contains no age/nationality and uses direct email/LinkedIn |

---

## 7. Technical Risks

1. **Aspect-Ratio Mismatch on `budget-tracker-dashboard.webp` (`1208 × 1371`):** In a `16:10` card frame, `object-cover` without framing config will crop the top/bottom of the dashboard. Using `FrameEditor` (or adjusting framing config) is recommended.
2. **Large Certificate File (`star-union-ai-workshop.png` at `1138 KB`):** Exceeds typical web image budgets if rendered inline; best kept as downloadable/linked assets or compressed if displayed as thumbnails.
3. **Public Asset Hosting vs. Supabase Storage:** Until `.env.local` and Supabase Storage are configured, static public assets (portrait, project images, CV) can be served from `public/assets/...` or uploaded to Supabase Storage once credentials are provided.
4. **Handoff `private/` Exclusion:** `README.md` mentions excluding `private/` from deployment (not present in the handoff folder inspected, which is good — verify no private backup is ever copied into `D:\Mariam-Portfolio\public`).

---

## 8. Recommended Implementation Sequence

1. **Owner Confirmation Gate:** Resolve the questions in Section 10 (branding name, MSR logo vs. `#mark-mariam`, missing `event-venue-management.md`, project years/roles, English TA org).
2. **Stage 1 — Asset Staging & Normalization:** Copy approved assets (`portrait.webp`, 3 project `.webp` images, normalized `Mariam-Sayed-Ramadan-CV.pdf`, and optionally certificates/branding) into `D:\Mariam-Portfolio\public\assets\...` (and/or `assets/portfolio-content/`).
3. **Stage 2 — Content & Data Integration:** Update `lib/data/defaults.ts` (and/or seed SQL for `portfolio_content` & `projects`) with verified handoff data, 4 skill groups, timeline entries, and real social/email/CV links.
4. **Stage 3 — UI Enhancements for Handoff Needs:**
   - Render `entry.link` in `TimelineSection.tsx` for certificate/organization verification links.
   - Optionally add a concise grouped Certificates block inside `TimelineSection` if approved.
   - Verify `SkillsSection` renders 4 carousels cleanly without performance issues.
5. **Stage 4 — Supabase & Live Verification:** Configure `.env.local`, run `001_initial_schema.sql`, seed data, frame `budget-tracker-dashboard.webp` and `portrait.webp` via `FrameEditor`, run `typecheck`, `lint`, `build`, and browser/responsive checks (`320px`–`1440px`).

---

## 9. Exact Files That Will Need Modification (When Phase 1 Begins)

- `lib/data/defaults.ts` — populate confirmed hero, about, 4 skill groups, social links, timeline, and footer data.
- `components/portfolio/TimelineSection.tsx` — render `entry.link` (and optional certificates list if approved).
- `components/portfolio/ContactSection.tsx` — omit pending Linktree row cleanly when `linktree_url` is `null` (currently renders `[CONTENT NEEDED]` if `null`).
- `components/portfolio/HeroSection.tsx` — omit Linktree button cleanly when `linktree_url` is `null` (currently renders disabled placeholder button).
- `app/layout.tsx` — update metadata title/description only if `Mariam Sayed Ramadan` is approved over `Mariam Sayed`.
- `public/assets/...` (new static copies of approved portrait, project screenshots, and CV PDF for immediate local rendering before/alongside Supabase Storage).
- `supabase/seed.sql` (optional new seed script for populating `portfolio_content` and `projects` in Supabase).

---

## 10. Questions Requiring Owner Confirmation

1. **Display Name:** Should the portfolio brand remain **`Mariam Sayed`** (as in the approved design) or change to **`Mariam Sayed Ramadan`** (as in the handoff docs & CV)?
2. **Logo / Mark:** Should we keep the custom folded-folio `#mark-mariam` SVG, or integrate the new **MSR** icon/wordmark from `assets/portfolio-content/branding/`?
3. **Missing Project Record:** Should we create `event-venue-management.md` (Project #7: *Premium Event & Venue Management System*), or omit it from the initial launch?
4. **Project Years & Individual Roles:** What are the exact completion years and Mariam's specific individual roles for FINORA, GM — Girls Market, Budget Tracker, RAG Chatbot, Shopping App, and HAKAMDAR?
5. **FINORA External Reference:** Should FINORA's card show only the `Repository` button, or also an `External Link` button to `Dashboard.png` on GitHub?
6. **English Teaching Assistant Organization:** What is the organization/center name for the `2024 – 2025` English Teaching Assistant entry (or should that entry be omitted)?
7. **Certificates Display:** Should the 24 certificates be shown on the public portfolio (e.g., a concise grouped list under Experience & Training), or kept off the public page for now?
8. **Supabase Credentials:** Are Supabase project URL, anon key, and service-role key ready to configure `.env.local` for Phase 1?
