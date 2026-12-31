# Final Project Report — Mariam Sayed Portfolio

**Project:** Mariam Sayed Portfolio & Full-Stack CMS  
**Repository:** `https://github.com/OMAS-org/Mariam-Portfolio`  
**Stack:** Next.js 15 (App Router), React 19, TypeScript (Strict), Custom CSS Design Tokens, Supabase (PostgreSQL, Auth, Storage, RLS), Zod, Recharts, Lucide React, Vercel  
**Delivery Date:** December 31, 2026

---

## 1. Executive Summary

The **Mariam Sayed Portfolio** is a full-stack, editorial-grade personal portfolio and content management system built for **Mariam Sayed**, a Computer Science student at the Faculty of Computers and Artificial Intelligence, Cairo University, focused on backend development, AI integration, and software testing.

Initially planned in `Day-06` as a dependency-free static HTML/CSS/JS site, the project evolved through structured iterative reviews into a production **Next.js 15 App Router + TypeScript + Supabase** application. It pairs a distinctive MSR purple visual identity (`#4922AE`, `#7044CB`, `#7444E3`, `#AC75FF`, `#D9BFFF`) and interactive frontend (binary Matrix intro, constellation canvas background, fine-pointer custom cursor, real mouse-tracking 3D tilt, and continuous skill carousels) with a protected administrative CMS supporting live editing of projects, 24 certificates, hero/about/skills/timeline content, branding, intro settings, navigation, desktop/mobile image framing, media storage, and privacy-conscious Recharts analytics.

All static checks (`typecheck`, `lint`, `build`), responsive layout checks (`320px` to `1920px`), and live Supabase Auth + CMS E2E verification passed with zero console errors, zero page errors, and zero broken assets.

---

## 2. Project Overview

The application serves two audiences:
- **Public Visitors (Recruiters, Engineers, Faculty):** Presents Mariam's confirmed academic profile, 4 grouped skill carousels, 6 verified software/AI/data projects with real action links, 4 featured certificates on the homepage plus a dedicated 24-certificate `/certificates` gallery, timeline, downloadable CV (`Mariam-Sayed-Ramadan-CV.pdf`), and 2 vertical contact cards (`Email` and `LinkedIn`).
- **Portfolio Owner / Administrator:** Provides a desktop-accessible CMS under `/admin/*` (accessible via `/admin/login` or double-clicking `MSR` in the navbar) backed by Supabase Auth, `public.admin_users`, and Row Level Security (RLS).

---

## 3. Problem Statement

Static personal portfolios suffer from four practical limitations:
1. **High Maintenance Friction:** Adding a project, updating skills, or uploading a new certificate requires editing source files and redeploying.
2. **Template Uniformity & Content Fabrication Risk:** Generic templates often rely on placeholder copy or stock metrics that misrepresent student work.
3. **Cross-Viewport Image Cropping Drift:** Portraits and project thumbnails framed for desktop (`320x400`) frequently crop poorly on mobile (`260x325`) without dedicated per-viewport framing controls.
4. **Lack of Asset & Engagement Visibility:** Without centralized storage and privacy-conscious analytics, tracking portfolio updates and visitor engagement requires manual tooling.

---

## 4. Objectives

1. Present only verified, owner-supplied personal information, projects, skills, CV, and 24 certificates—with zero fabricated claims or fake historical analytics.
2. Migrate the approved interactive design preview into a strict TypeScript **Next.js 15 App Router** architecture.
3. Implement a unified **MSR purple design token system** supporting synchronized Light and Dark themes across the intro, main portfolio, `/certificates`, and `/admin/*`.
4. Provision **Supabase** (PostgreSQL, Auth, Storage, RLS) to power a live 14-module Admin CMS with automatic local fallback (`lib/data/defaults.ts`) when offline.
5. Verify accessibility (WCAG 2.2 AA contrast, keyboard navigation, `prefers-reduced-motion`), responsiveness (`320px`–`1920px`), and production deployment.

---

## 5. Scope and Requirements

### Functional Scope
- **Public Routes:** `/` (main portfolio) and `/certificates` (category-filtered gallery of 24 certificates without cluttering search inputs).
- **Admin Routes:** `/admin/login` (with mobile guard) and protected `/admin/dashboard`, `/admin/projects`, `/admin/certificates`, `/admin/content`, `/admin/appearance`, `/admin/media`, `/admin/analytics`, `/admin/settings`.
- **Interactive Features:** Fresh-load `BinaryIntro` (no Skip/Replay/Escape bypass), shrinkable `MSR` pill `Navbar` with Crown/Logout admin icons, `AmbientBackground`, `CustomCursor`, `TiltCard`, `SkillsSection` carousels, and Pointer-Events `FrameEditor`.

### Non-Functional Requirements
- Strict TypeScript (`tsc --noEmit`), zero ESLint errors, and clean Next.js production build.
- Zero horizontal overflow across `320px`, `375px`, `768px`, `1024px`, `1440px`, and `1920px`.
- Least-privilege RLS (`public.is_admin()`), Zod input validation, and zero exposure of secrets or service-role keys.

---

## 6. Technology Stack and Justification

Every technology in the final application was selected based on concrete architectural needs rather than default boilerplate conventions:

| Layer | Selected Technology | Justification & Alternatives Considered |
| --- | --- | --- |
| **Framework** | **Next.js 15.5.31 (App Router)** + **React 19.3.1** | Chosen over a plain static HTML/JS site (the initial `Day-06` plan) and over client-only SPAs because App Router cleanly separates `(public)` Server Components from `(admin)` protected routes, provides built-in `/api/*` route handlers for auth/uploads/analytics, and supports `revalidatePath()` so CMS edits appear immediately without rebuilding code. |
| **Language** | **TypeScript 6 (strict mode)** | Chosen over plain JavaScript to enforce end-to-end type safety across Supabase database rows (`types/database.ts`), Zod schemas (`lib/validation/schemas.ts`), and React props, catching contract mismatches at build time. |
| **Styling** | **Custom CSS + CSS Custom Properties** (`app/portfolio.css`, `app/admin.css`, `css/tokens.css`) | **Tailwind CSS is intentionally NOT used.** Instead of introducing Tailwind utility classes, the project preserves the custom CSS architecture and MSR purple token system (`#4922AE`, `#7044CB`, `#7444E3`, `#AC75FF`, `#D9BFFF`), enabling fluid `clamp()` typography, synchronized Light/Dark theme variables, and fine-grained control over 3D tilt, carousels, and print/responsive rules with zero utility framework overhead. |
| **Database, Auth & Storage** | **Supabase** (PostgreSQL + Auth + Storage + `@supabase/ssr`) | Chosen over custom Express/MongoDB or Firebase because PostgreSQL provides relational integrity (`admin_users`, `projects`, `certificates`, `portfolio_content`, `image_framing_configs`, `analytics_events`), `@supabase/ssr` handles HTTP-only cookie sessions seamlessly in Next.js Server Components, Storage (`portfolio-assets`) hosts uploaded media, and Row Level Security enforces authorization at the database layer. |
| **Validation** | **Zod (`^3.24.2`)** | Chosen over ad-hoc manual `if` checks to validate all admin API payloads and enforce safe URL schemes (`https:`, `mailto:`, relative paths) consistently. |
| **Charts** | **Recharts (`^2.15.1`)** | Chosen over heavy Canvas/D3 chart suites for composable, responsive React charts (`LineChart`, `BarChart`) in `/admin/analytics`. |
| **Icons** | **Lucide React (`^0.475.0`)** | Chosen over external icon font CDNs for tree-shakeable, accessible inline SVG icons with consistent stroke weight across navbar, cards, and admin views. |
| **Deployment** | **Vercel** | Chosen over static-only hosts (such as GitHub Pages) and over initial Netlify scaffolding because Vercel provides first-class Next.js 15 App Router SSR, middleware, and API route execution. |

---

## 7. System Architecture

The application follows a clean three-tier architecture:
1. **Presentation Layer (`app/(public)/`, `components/portfolio/`):** Server Components (`app/(public)/page.tsx`, `app/(public)/certificates/page.tsx`) fetch published CMS data via `lib/data/portfolio.ts` and hydrate interactive client islands (`PortfolioShell`, `BinaryIntro`, `AmbientBackground`, `CustomCursor`, `Navbar`, `TiltCard`, `FramedImage`, `CertificatesGallery`).
2. **Application & API Layer (`app/api/`, `app/(admin)/`, `lib/`):**
   - `middleware.ts` refreshes Supabase SSR cookies.
   - `lib/supabase/auth.ts` (`requireAdmin()`) verifies both `supabase.auth.getUser()` and `public.admin_users.is_active = true`.
   - Admin API routes (`/api/admin/projects`, `/api/admin/certificates`, `/api/admin/content`, `/api/admin/framing`, `/api/admin/media`, `/api/admin/upload`) validate payloads with Zod and trigger `revalidatePath('/')` / `revalidatePath('/certificates')`.
3. **Persistence Layer (`supabase/`):** Managed PostgreSQL + Storage (`portfolio-assets`), with automatic fallback to `lib/data/defaults.ts` and `lib/data/certificates.ts` when environment variables are absent.

---

## 8. Database Design

Defined in `supabase/migrations/001_initial_schema.sql` and `002_cms_and_certificates.sql`, and seeded idempotently via `supabase/seed.sql`:

1. **`admin_users`**: `id`, `user_id` (UUID FK to `auth.users`), `email`, `role`, `is_active`, `created_at`.
2. **`projects`**: `id`, `slug` (unique), `title`, `description`, `category`, `technologies` (`text[]`), `image_url`, `image_alt`, `repo_url`, `demo_url`, `download_url`, `external_url`, `is_featured`, `is_published`, `display_order`, timestamps.
3. **`certificates`**: `id`, `slug` (unique), `title`, `issuer`, `category`, `issue_date` (nullable), `description` (nullable), `file_url`, `preview_url`, `verification_url` (nullable), `is_featured`, `is_published`, `display_order`, timestamps.
4. **`portfolio_content`**: `section_key` (PK), `content` (JSONB), `updated_at`, `updated_by`. Stores 12 CMS sections (`general`, `hero`, `about`, `skills`, `timeline`, `contact`, `footer`, `branding`, `intro`, `navigation`, `seo`, `appearance`).
5. **`image_framing_configs`**: `id`, `target_type`, `target_key`, `desktop_zoom`, `desktop_offset_x`, `desktop_offset_y`, `mobile_zoom`, `mobile_offset_x`, `mobile_offset_y`, `updated_at`.
6. **`analytics_events`** & **`analytics_daily_summary` view**: `event_type`, `path`, `target_slug`, `referrer`, `viewport_width`, `created_at` (no PII stored).

---

## 9. Authentication and Security

- **Password Auth + Role Table:** Public registration is disabled. Sign-in (`POST /api/auth/session`) authenticates against Supabase Auth and checks `public.admin_users` (`is_active = true`). Sign-out (`DELETE /api/auth/session`) clears session cookies immediately.
- **Row Level Security (RLS):** `public.is_active_admin()` / `public.is_admin()` gates all `INSERT`, `UPDATE`, and `DELETE` operations. Public (`anon`) callers can only `SELECT` published projects/certificates, `portfolio_content`, and `image_framing_configs`, and `INSERT` into `analytics_events`.
- **Storage Security:** `portfolio-assets` allows public reads for published media while restricting uploads, replacements, and deletions to verified active admins after MIME-type and size validation.
- **Secret Hygiene:** Service-role keys are never imported in client bundles; `.env.local` is gitignored and excluded from source control.

---

## 10. Development Planning Methodology

The project followed a **docs-first, gated, iterative planning methodology** anchored in `AGENTS.md` and `Day-06/`:
1. **Constraint-Driven Scoping:** Established explicit non-goals (no fabricated data, no fake metrics, WCAG 2.2 AA accessibility) before writing UI code.
2. **Design-Before-Production Validation:** Validated visual direction and interactions in an isolated preview (`design-preview.html`) before migrating to Next.js.
3. **Asset & Content Verification Gate:** Audited the owner's handoff (`D:\Mariam-Portfolio-Handoff`) in `Day-07/phase-00-workspace-audit.md` prior to integrating real content and certificates.
4. **Incremental Build & Verification Gates:** Every implementation phase ended with `typecheck`, `lint`, `build`, and headless browser verification logged in `docs/final-project/implementation-log.md`.

---

## 11. Project Plan Creation

The original plan was authored in `Day-06/project-brief.md`, `Day-06/architecture-plan.md`, and `Day-06/plan-amendments.md` (consolidated and updated in [`docs/project-plan.md`](../project-plan.md)). It defined objectives, confirmed facts, section contracts, responsive breakpoints (`320px`–`1440px`), WCAG 2.2 AA targets, performance budgets, and pre-deploy verification gates.

---

## 12. Iterative Planning and Review

The plan underwent **four documented review cycles** recorded in `Day-06/plan-amendments.md` and `Day-07/` reports:
1. **Amendment 1–5 (`Day-06`):** Replaced a generic dark-hero/fake-projects draft with an identity-safe, mobile-first architecture, honest contact links, and progressive enhancement.
2. **Design Revision (`Day-06`):** Incorporated the Matrix/binary intro, reference-inspired navbar, interactive background, custom cursor, and animated skill carousels after inspecting the reference portfolio.
3. **Full-Stack Migration (`Phase 1`):** Expanded scope from static HTML/CSS/JS to Next.js 15 + Supabase + Admin CMS + Frame Editor + Analytics to make the portfolio sustainably manageable by Mariam without code edits.
4. **Brand & UI Refinement (`Phase 1`–`2`):** Transformed colors to Mariam's MSR purple identity, added `/certificates` for 24 real certificates, refined the `MSR` navbar to fit admin Crown/Logout icons, unified `FrameEditor` dimensions with live cards, and connected live Supabase Auth/Storage.

---

## 13. AI-Assisted Development Workflow

Development combined human architectural oversight with specialized AI workflows:
- **Antigravity (Primary Implementation Agent):** Executed workspace audits, Next.js migration, MSR brand transformation, Supabase SQL migrations & seeding, CMS managers, Frame Editor, Recharts analytics, headless Chrome E2E testing, documentation, and presentation generation.
- **ChatGPT / OpenAI Codex (External Planning & Review):** Used by the owner outside the IDE for roadmap alignment, prompt structuring, and milestone reviews.
- **Human Owner Decisions:** Supplied confirmed content/assets (`D:\Mariam-Portfolio-Handoff`), approved design previews, and controlled Git/deployment authorization.

---

## 14. Prompt Engineering and Agent Usage

Detailed in [`docs/prompt-log.md`](../prompt-log.md), prompts evolved from **structured Planning Mode specifications** (`Day-06` brief & amendments) to **phased execution prompts** (`Phase 0` read-only audit → `Phase 1` brand/CMS → `Phase 1.5` Supabase audit → `Phase 2` UI/Auth refinement → `Final Delivery` cleanup/QA/docs/release) and **targeted surgical follow-ups** (e.g., cursor z-index over intro, reference-style background, exact `FrameEditor` dimensions, zoomed-image drag fix, and shrinkable `MSR` navbar).

---

## 15. Implementation Process

1. **Public Experience:** Built `BinaryIntro` (Matrix rain in MSR purple, fresh-load lifecycle), `Navbar` (`MSR` pill, Light/Dark toggle, mobile drawer, double-click admin modal, icon-only Crown/Logout), `HeroSection` (portrait + `FramedImage` + `TiltCard`, LinkedIn/GitHub, `Explore Projects`, `Download CV`), `AboutSection`, `SkillsSection` (4 continuous carousels), `ProjectsSection` (6 projects), `CertificatesSection` + `/certificates` (`CertificatesGallery` with 7-button category sidebar), `TimelineSection`, `ContactSection` (2 vertical `TiltCard`s), and `FooterSection` (`© 2026 Omar Abdelaziz`).
2. **Admin CMS:** Built 7 protected pages under `/admin/(protected)/` with Zod-validated API routes and `revalidatePath` cache invalidation.

---

## 16. Testing and Quality Assurance

| Check | Scope / Command | Verified Result |
| --- | --- | --- |
| **TypeScript** | `npm run typecheck` (`tsc --noEmit`) | **PASS** (exit code `0`) |
| **ESLint** | `npm run lint` (`eslint .`) | **PASS** (exit code `0`, `0` warnings) |
| **Production Build** | `npm run build` (`next build`) | **PASS** (`13/13` routes + middleware) |
| **Local Production E2E** (`next start` + headless Chrome) | Intro, Light/Dark themes, `/certificates` (`24` cards, `7` categories, no search), live Supabase Auth (`POST /api/auth/session` -> `200`, `isAdmin: true`), Crown/Logout icons, `7` `/admin/*` routes (`200`), live CMS write (`PUT /api/admin/content` -> `200`) | **PASS** (`0` console errors, `0` page errors, `0` failed requests, `0` broken images) |
| **Responsive Overflow** | `320px`, `375px`, `768px`, `1024px`, `1440px`, `1920px` | **PASS** (`scrollWidth <= clientWidth` at all 6 widths) |

---

## 17. Deployment and Integration

- **Supabase (`byhhkqiblbtzqbwapxdh`, `eu-central-1`):** Migrations `001` and `002` applied; `seed.sql` populated `12` content keys, `6` projects, `24` certificates, `1` active `admin_users` record, and `portfolio-assets` bucket.
- **GitHub:** Public repository `https://github.com/OMAS-org/Mariam-Portfolio` (`main` branch).
- **Vercel (`https://mariam-sayed.vercel.app/`):** Live and publicly accessible. Verified HTTP `200` on `/`, `/certificates`, `/admin/login`, and `/api/auth/session` with `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, and `NEXT_PUBLIC_SITE_URL` configured.

---

## 18. Challenges and Solutions

1. **Image Framing Proportions (`FrameEditor` vs. Live Site):** Initial editor preview did not match the live `4:5` Hero portrait or project card aspect ratio. Solved by aligning `FrameEditor` to exact target dimensions (`320x400` desktop, `260x325` mobile) with Pointer-Events drag and minimum-zoom clamping.
2. **Zoomed Image Dragging:** Dragging was blocked when zoomed due to pointer capture/clamping bounds. Fixed in `FrameEditor.tsx` so zoomed images pan smoothly within clamped edges.
3. **Navbar Width with Admin Icons:** Long brand text crowded the Crown and Logout icons. Shortened the navbar brand label to `MSR` with a shrinkable/stretchable pill container.
4. **React 19 & ESLint 9 Migration Friction:** Resolved `TS2882` CSS import typing via `types/css.d.ts`, Zod v4 `z.record(z.string(), z.unknown())`, and React 19 `set-state-in-effect` lint rules via `useSyncExternalStore` and event-driven state updates.

---

## 19. Deviations from the Original Plan

| Area | Original Plan (`Day-06`) | Final Implementation | Reason for Deviation |
| --- | --- | --- | --- |
| **Stack** | Static HTML/CSS/JS, no build step | Next.js 15 App Router + TypeScript + Supabase | Owner requested a live Admin CMS, Auth, Storage, Frame Editor, and Analytics. |
| **Visual Palette** | Warm paper & terracotta editorial | MSR purple (`#4922AE`–`#D9BFFF`) + Light/Dark themes | Aligned with Mariam's supplied MSR branding assets and approved design revision. |
| **Sections** | 4 sections (Hero, About, Projects, Contact) | Added Intro, Skills Carousels, Certificates (`/certificates`), Timeline | Required to showcase Mariam's 4 skill groups and 24 real certificates. |
| **Hosting** | GitHub Pages / Netlify | Vercel + Supabase | Better native runtime for Next.js 15 App Router SSR and API routes. |

---

## 20. Results and Achievements

- Delivered a complete, accessible, responsive portfolio showcasing **6 projects**, **4 skill groups**, **24 certificates**, and **Mariam's verified CV** without a single fabricated claim.
- Built a full **14-module Admin CMS** with Pointer-Events desktop/mobile framing, Storage uploads, and Recharts analytics.
- Passed `typecheck`, `lint`, `build`, 6-viewport responsive checks, and live Supabase Auth/CMS E2E tests with zero errors.

---

## 21. Limitations and Future Improvements

- **Initial Admin Password:** The temporary initial password in Supabase Auth should be rotated after first production login.
- **Future Enhancements:** Add Playwright E2E checks to GitHub Actions CI and optional multi-editor role management in `/admin/settings`.

---

## 22. Lessons Learned

1. **Docs-First & No-Fabrication Guardrails Work:** Defining strict content rules in `AGENTS.md` prevented placeholder data from leaking into production.
2. **Design Tokens Pay Off:** Centralizing colors, spacing, and typography in CSS custom properties made the full MSR purple brand transformation clean and consistent without Tailwind.
3. **Verify External Integrations Live:** Auditing live GitHub ownership (`OMAS-org/Mariam-Portfolio`) and live Vercel HTTP responses caught Deployment Protection (`ssoProtection`) and alias drift that static local builds alone cannot detect.

---

## 23. Conclusion

The **Mariam Sayed Portfolio** successfully bridges thoughtful visual craft with production-grade full-stack engineering. By combining Next.js 15, strict TypeScript, custom CSS design tokens, and Supabase PostgreSQL/Auth/Storage/RLS, the project delivers an authentic public showcase and a sustainable self-service CMS ready for final academic presentation once Vercel Deployment Protection is toggled off.

---

## 24. Project Links

- **GitHub Repository:** https://github.com/OMAS-org/Mariam-Portfolio
- **Vercel Deployment URL:** https://mariam-sayed.vercel.app/ *(live and verified HTTP `200`)*
- **Project Plan:** [`docs/project-plan.md`](../project-plan.md)
- **Prompt Log:** [`docs/prompt-log.md`](../prompt-log.md)
- **Deployment Guide:** [`docs/final-project/deployment.md`](./deployment.md)
- **Implementation Log:** [`docs/final-project/implementation-log.md`](./implementation-log.md)
- **Presentation:** [`docs/final-project/Mariam-Sayed-Portfolio-Presentation.pptx`](./Mariam-Sayed-Portfolio-Presentation.pptx)
