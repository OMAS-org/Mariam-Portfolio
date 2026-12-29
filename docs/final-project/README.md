# Mariam Sayed Portfolio — Final Project Documentation

**Target Deadline:** December 31, 2026 — 11:59 PM  
**Project Root:** `D:\Mariam-Portfolio`  
**Status:** Phase 1 Full-Stack Migration & Foundation Implemented (awaiting Supabase credentials & real content from Mariam)

---

## 1. Technology Selection Rationale

- **Next.js 15 App Router + TypeScript (strict):** Clean separation of `(public)` SSR/client portfolio routes and `(admin)` protected dashboard routes, built-in API route handlers, and Netlify compatibility.
- **Existing CSS + `css/tokens.css`:** Preserved the approved editorial visual identity without introducing Tailwind or third-party font/icon CDNs.
- **Supabase (PostgreSQL, Auth, Storage, RLS):** Provides managed Postgres, email/password authentication without public registration, object storage (`portfolio-assets`), and database-enforced Row Level Security (`public.is_admin()`).
- **Recharts:** React-native charting library for the dedicated `/admin/analytics` view (`LineChart`, `BarChart`).
- **Zod:** Strict server-side payload validation for projects, framing configs, content sections, and analytics events.

---

## 2. Architecture & Security Decisions

- **Public vs. Admin Route Groups:**
  - `app/(public)/page.tsx`: Server Component loading published content, published projects, and framing configs via `lib/data/portfolio.ts`, with safe fallback to confirmed baseline + `[CONTENT NEEDED]` placeholders when Supabase env vars are not yet configured.
  - `app/(admin)/admin/(protected)/layout.tsx`: Server-side `requireAdmin()` guard verifying both `supabase.auth.getUser()` and `public.admin_users` (`is_active = true`), plus `middleware.ts` session refresh.
  - `app/api/admin/*`: Every admin API endpoint enforces `getAdminSession()` server-side; `SUPABASE_SERVICE_ROLE_KEY` is never imported or exposed in client components.
- **Least-Privilege RLS (`supabase/migrations/001_initial_schema.sql`):**
  - `projects`: `anon` can `SELECT` only `is_published = true`; only `public.is_admin()` can `INSERT`, `UPDATE`, `DELETE`.
  - `portfolio_content` & `image_framing_configs`: public `SELECT`, admin-only writes.
  - `analytics_events`: public `INSERT` only (no public `SELECT`); admin-only reads.
  - `storage.objects` (`portfolio-assets`): public `SELECT`, admin-only `INSERT`/`UPDATE`/`DELETE`.
- **No Contact Form & No Fabricated Content:** Contact remains direct links (`mailto:`, LinkedIn, GitHub, Linktree, approved CV). Analytics starts empty (`0` events) until real production traffic arrives.

---

## 3. AI Tools & Workflow Attribution

- **Antigravity (primary implementation agent in this workspace):**
  - Executed the Next.js 15 App Router + TypeScript migration, Supabase schema/RLS migration, typed clients, server-side admin auth, dashboard shell, Pointer-Events `FrameEditor`, Recharts `AnalyticsCharts`, Projects CRUD, Content CMS, and `typecheck`/`lint`/`build` verification.
- **ChatGPT / OpenAI Codex:**
  - Used externally by the project owner for planning, prompt authoring, and reviews outside this session.
- **Manual User Actions Remaining:**
  - Providing Mariam's real content/assets in `content/` and `assets/portfolio-content/`.
  - Creating the Supabase project, running `supabase/migrations/001_initial_schema.sql`, creating the first admin user, and configuring `.env.local` / Netlify environment variables.

---

## 4. Outstanding Tasks

1. Configure `.env.local` with real Supabase URL, anon key, and service-role key.
2. Run `supabase/migrations/001_initial_schema.sql` in Supabase SQL Editor and insert Mariam's `admin_users` record.
3. Populate real content and assets collected from `content/` via `/admin/content` and `/admin/projects`.
4. Run live end-to-end verification against connected Supabase (login, upload, framing save, project CRUD, analytics ingestion) before deploying to Netlify.
