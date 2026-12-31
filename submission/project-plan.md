# Project Plan — Mariam Sayed Portfolio

**Project:** Mariam Sayed Portfolio & Full-Stack CMS  
**Repository:** `https://github.com/OMAS-org/Mariam-Portfolio`  
**Owner:** Mariam Sayed  
**Target Delivery:** December 31, 2026

---

## 1. Project Objectives and Scope

### Objectives
- Build an authentic, accessible, responsive personal portfolio for **Mariam Sayed** (Computer Science student at the Faculty of Computers and Artificial Intelligence, Cairo University, focused on backend development, AI integration, and software testing).
- Present only verified, owner-supplied content: 6 real projects, 4 skill groups, timeline entries, 24 certificates, LinkedIn/GitHub/Email contact routes, and a downloadable CV (`Mariam-Sayed-Ramadan-CV.pdf`).
- Evolve the initial static concept into a full-stack **Next.js 15 App Router + Supabase** platform with an **Admin CMS**, **Desktop/Mobile Image Frame Editor**, **Media Library**, and **First-Party Analytics** so content can be updated without code edits.

### In-Scope Deliverables
- Public portfolio (`/`), dedicated certificates gallery (`/certificates`), and protected admin dashboard (`/admin/*`).
- Supabase PostgreSQL schema (`001_initial_schema.sql`, `002_cms_and_certificates.sql`), idempotent `seed.sql`, Row Level Security (RLS), and Storage (`portfolio-assets`).
- Complete documentation (`README.md`, `docs/project-plan.md`, `docs/prompt-log.md`, `docs/final-project/FINAL-PROJECT-REPORT.md` & `.pdf`, `docs/final-project/deployment.md`, `docs/final-project/implementation-log.md`) and presentation (`docs/final-project/Mariam-Sayed-Portfolio-Presentation.pptx`).

### Out-of-Scope / Explicit Non-Goals
- No fabricated projects, skills, dates, roles, or fake historical analytics.
- No public user registration or unapproved third-party contact form endpoints.
- No Tailwind CSS or external font/icon CDNs; styling relies on custom CSS + CSS custom properties and `lucide-react`.

---

## 2. Technology Selection & Justification

| Technology | Role | Justification |
| --- | --- | --- |
| **Next.js 15 (App Router)** | Full-stack React framework | Enables clean `(public)` vs `(admin)` route groups, Server Components for fast initial loads, API route handlers, and seamless Vercel deployment. |
| **TypeScript (strict)** | Static typing | Prevents data-shape mismatches across Supabase queries, Zod schemas, and UI components. |
| **Custom CSS + CSS Tokens** | Styling & theming | Preserves the custom MSR purple design system (`#4922AE`, `#7044CB`, `#7444E3`, `#AC75FF`, `#D9BFFF`), fluid `clamp()`, and synchronized Light/Dark themes without Tailwind utility overhead. |
| **Supabase (PostgreSQL + Auth + Storage + RLS)** | Backend & persistence | Provides managed Postgres, cookie-based SSR Auth (`@supabase/ssr`), object storage (`portfolio-assets`), and database-enforced Row Level Security (`is_active_admin()`). |
| **Zod** | Payload validation | Enforces strict server-side input validation and safe URL schemes (`https:`, `mailto:`, relative paths) on all API routes. |
| **Recharts** | Analytics visualization | Lightweight React-native charting library for the dedicated `/admin/analytics` dashboard. |
| **Vercel** | Hosting & CI/CD | Native Next.js runtime with Git integration and encrypted environment variable management. |

---

## 3. Architecture and System Design

- **Route Groups:**
  - `app/(public)/`: `page.tsx` (main portfolio) and `certificates/page.tsx` (24-certificate gallery).
  - `app/(admin)/admin/`: `login/page.tsx` (with mobile guard) and `(protected)/` routes (`dashboard`, `projects`, `certificates`, `content`, `appearance`, `media`, `analytics`, `settings`) gated by server-side `requireAdmin()`.
  - `app/api/`: `auth/session`, `analytics`, and `admin/*` (`projects`, `certificates`, `content`, `framing`, `media`, `upload`).
- **Resilient Fallback:** `lib/data/portfolio.ts` queries Supabase on the server and merges/falls back to `lib/data/defaults.ts` and `lib/data/certificates.ts` when offline or unconfigured.

---

## 4. Development Phases, Tasks, Dependencies & Milestones

| Phase | Tasks & Subtasks | Dependencies | Milestone | Status |
| --- | --- | --- | --- | --- |
| **Phase 0: Planning & Design Preview** (`Day-06`) | Project brief, architecture plan, plan amendments, design tokens, `design-preview.html`, reference analysis, content collection templates. | Owner brief & reference analysis | Approved visual direction & design preview | **Completed** |
| **Phase 0.5: Workspace & Supabase Audit** (`Day-07`) | Audit `D:\Mariam-Portfolio-Handoff` assets, 24 certificates, CV, and Supabase MCP connection. | Owner handoff package | Verified content & asset inventory | **Completed** |
| **Phase 1: Full-Stack Migration & Brand Transformation** | Next.js 15 App Router migration, MSR purple token system, `BinaryIntro` redesign, 24-certificate `/certificates` gallery, `001` & `002` SQL migrations, 14-module CMS. | Phase 0.5 inventory | Compiling Next.js app with full CMS & local fallback | **Completed** |
| **Phase 1.5 & 2: Supabase Provisioning, Auth & UI Refinement** | Create Supabase project (`byhhkqiblbtzqbwapxdh`), apply migrations & `seed.sql`, configure `admin_users`, double-click `MSR` modal, Crown/Logout navbar icons, 3D `TiltCard`, 2 vertical Contact cards, `FrameEditor` Pointer Events fix, reference-inspired `AmbientBackground`. | Supabase org access & Phase 1 codebase | Live Supabase DB + Auth + refined UI | **Completed** |
| **Phase 3–8: Cleanup, E2E QA, Docs, Presentation, Git & Deploy** | Dead code/CSS cleanup, `typecheck`/`lint`/`build`, headless Chrome E2E across 6 viewports, live Auth & CMS write test, final report (`.md`/`.pdf`), 20-slide `.pptx`, GitHub push, Vercel deployment. | Phase 2 codebase & Vercel auth | Production build, GitHub push, Vercel deploy | **Completed (Vercel public access needs SSO toggle)** |

---

## 5. Testing and Quality Assurance Strategy

1. **Static Verification:** `npx next typegen`, `npm run typecheck` (`tsc --noEmit`), and `npm run lint` (`eslint .`).
2. **Production Build:** `npm run build` verifying all routes and middleware compile cleanly.
3. **Functional & Auth E2E (`next start` + headless Chrome):**
   - Intro lifecycle (renders on fresh load, no Skip/Replay/Escape bypass).
   - Theme switching, `/certificates` sidebar filtering (24 cards, 7 categories, no search bar), 2 vertical contact cards, footer attribution.
   - Live Supabase Auth (`POST /api/auth/session` -> `200`, `isAdmin: true`), Crown/Logout navbar icons, all 7 `/admin/*` pages (`200`), and live CMS write (`PUT /api/admin/content` -> `200`).
4. **Responsive & Runtime Checks:** Zero horizontal overflow at `320px`, `375px`, `768px`, `1024px`, `1440px`, and `1920px`; zero console errors, zero page errors, zero broken images.

---

## 6. Deployment Strategy

- **Source Control:** GitHub repository `OMAS-org/Mariam-Portfolio` (`main` branch).
- **Platform:** Vercel Next.js Production linked to GitHub, with `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, and `NEXT_PUBLIC_SITE_URL` configured in Vercel Environment Variables.
- **Database & Storage:** Supabase (`eu-central-1`, ref `byhhkqiblbtzqbwapxdh`).

---

## 7. Risks and Mitigation Strategies

| Risk | Impact | Mitigation |
| --- | --- | --- |
| Fabricating unconfirmed personal/project data | High | Strict no-fabrication rule; only verified handoff content & `[CONTENT NEEDED]` markers used until confirmed. |
| Exposing Supabase credentials or admin secrets | High | Never commit `.env.local`; zero service-role key usage in client bundles; server-side `requireAdmin()` + RLS. |
| Image framing mismatch between editor and site | Medium | Unified `FrameEditor` and `FramedImage` aspect ratios (`4:5` / `320x400` desktop, `260x325` mobile) with zoom clamping. |
| Supabase unavailability in offline/local environments | Medium | Typed defaults in `lib/data/defaults.ts` and `lib/data/certificates.ts` provide automatic fallback. |
| Vercel Deployment Protection blocking public visitors | Medium | Documented check to disable SSO Protection for public production routes. |

---

## 8. Plan Evolution & Iterative Review

1. **Initial Plan (`Day-06/plan-amendments.md`):** Started as a static HTML/CSS/JS editorial portfolio with no framework or backend.
2. **Design Revision:** Added the Matrix/binary intro, reference-inspired navbar, interactive constellation background, custom cursor, and continuous skill carousels while preserving Mariam's own identity.
3. **Full-Stack Migration (`Phase 1`):** Upgraded from static HTML to **Next.js 15 App Router + TypeScript + Supabase** to support a real Admin CMS, Recharts analytics, and Pointer-Events `FrameEditor`.
4. **Brand & Content Integration (`Phase 1`–`2`):** Replaced generic editorial colors with Mariam's **MSR purple palette**, integrated 24 real certificates with `/certificates`, refined the `MSR` shrinkable navbar with double-click admin access, and connected live Supabase Auth and Storage.
