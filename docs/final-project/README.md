# Mariam Sayed Portfolio — Documentation Overview

**Repository:** `https://github.com/OMAS-org/Mariam-Portfolio`  
**Project Root:** `D:\Mariam-Portfolio`  
**Status:** Finalized, QA-verified, and deployed (with Vercel Deployment Protection check noted in `FINAL-SUBMISSION-AUDIT.md`)

---

## 1. Technology Selection Rationale

- **Next.js 15 App Router + TypeScript (strict):** Clean separation of `(public)` Server/Client portfolio routes and `(admin)` protected dashboard routes, built-in API route handlers, and native Vercel runtime support.
- **Custom CSS + CSS Design Tokens (`css/tokens.css`, `app/portfolio.css`, `app/admin.css`):** Preserves the MSR purple visual identity (`#4922AE`–`#D9BFFF`), fluid `clamp()`, and synchronized Light/Dark themes without introducing Tailwind CSS or external font CDNs.
- **Supabase (PostgreSQL, Auth, Storage, RLS):** Provides managed Postgres (`001_initial_schema.sql`, `002_cms_and_certificates.sql`), SSR cookie-based Auth without public registration, `portfolio-assets` Storage, and database-enforced Row Level Security (`public.is_admin()`).
- **Recharts:** React-native charting library for the dedicated `/admin/analytics` dashboard (`LineChart`, `BarChart`).
- **Zod:** Strict server-side payload validation for projects, certificates, framing configs, content sections, and analytics events.

---

## 2. Architecture & Security Decisions

- **Public vs. Admin Route Groups:**
  - `app/(public)/page.tsx` and `app/(public)/certificates/page.tsx`: Server Components loading published content, projects, certificates, and framing configs via `lib/data/portfolio.ts`, with resilient fallback to `lib/data/defaults.ts` and `lib/data/certificates.ts`.
  - `app/(admin)/admin/(protected)/layout.tsx`: Server-side `requireAdmin()` guard verifying both `supabase.auth.getUser()` and `public.admin_users` (`is_active = true`).
  - `app/api/admin/*`: Every admin API endpoint enforces `requireAdmin()` server-side; no service-role key is exposed in client bundles.
- **Least-Privilege RLS:** Public callers can `SELECT` only published `projects` and `certificates`, `portfolio_content`, and `image_framing_configs`, and can `INSERT` privacy-conscious `analytics_events`. All writes require `public.is_admin()`.

---

## 3. Documentation Index

- [`docs/project-plan.md`](../project-plan.md) — Complete project plan, milestones, risks, and plan evolution
- [`docs/prompt-log.md`](../prompt-log.md) — Structured prompt & AI workflow log
- [`docs/project-links.md`](../project-links.md) — Central repository, deployment, and documentation links
- [`docs/final-project/FINAL-PROJECT-REPORT.md`](./FINAL-PROJECT-REPORT.md) — Comprehensive 24-section academic report
- [`docs/final-project/FINAL-PROJECT-REPORT.pdf`](./FINAL-PROJECT-REPORT.pdf) — Formatted PDF export of the final report
- [`docs/final-project/Mariam-Sayed-Portfolio-Presentation.pptx`](./Mariam-Sayed-Portfolio-Presentation.pptx) — 20-slide defense presentation
- [`docs/final-project/deployment.md`](./deployment.md) — Supabase & Vercel deployment guide
- [`docs/final-project/implementation-log.md`](./implementation-log.md) — Chronological engineering & verification log
