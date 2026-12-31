# Final Project Report — Mariam Sayed Portfolio

**Project:** Mariam Sayed Portfolio & Full-Stack CMS  
**Repository:** `https://github.com/EngOmarAbd-Elaziz/Mariam-Portfolio`  
**Stack:** Next.js 15 (App Router), React 19, TypeScript (Strict), Supabase (PostgreSQL, Auth, Storage, RLS), Recharts, Custom CSS Design Tokens  
**Delivery Date:** December 31, 2026

---

## 1. Executive Summary

The **Mariam Sayed Portfolio** is a full-stack, editorial-grade personal portfolio and content management system built with Next.js App Router, TypeScript, and Supabase. It pairs a distinctive purple-accented visual identity (`#4922AE`, `#7044CB`, `#7444E3`, `#AC75FF`, `#D9BFFF`) and interactive frontend (binary Matrix intro, constellation canvas background, custom cursor, real mouse-tracking 3D tilt, and continuous skill carousels) with a protected administrative CMS supporting live editing of projects, certificates, hero/about/skills/timeline content, branding, intro settings, navigation, image framing, media storage, and first-party privacy-conscious analytics.

All TypeScript, ESLint, production Next.js build checks, responsive layout checks (`320px` to `1920px`), and live Supabase Auth + CMS E2E verification passed with zero console errors, zero page errors, and zero broken assets.

---

## 2. Project Overview and Objectives

### Objectives
- Present Mariam Sayed's academic background (Computer Science student at Cairo University), technical skills, software engineering / QA / AI / data projects, timeline, and 24 verified certificates in an authentic, accessible web experience.
- Provide a full-featured, database-backed CMS so every public section, project, certificate, and brand appearance setting can be managed without modifying source code.
- Enforce strict security: Supabase Auth + `public.admin_users` authorization, Row Level Security (RLS), Zod schema validation, and zero exposure of service-role keys or secrets.
- Support resilient local fallback (`lib/data/defaults.ts` and `lib/data/certificates.ts`) if Supabase environment variables are absent.

---

## 3. Technology Stack and Architecture

| Layer | Technology | Version / Notes |
| --- | --- | --- |
| Framework | Next.js (App Router) | `15.5.31` |
| UI Library | React & React DOM | `19.3.1` |
| Language | TypeScript (strict mode) | `^6.0.3` |
| Styling | Custom CSS + CSS Custom Properties | `app/portfolio.css`, `app/admin.css` (no Tailwind) |
| Database & Auth | Supabase (`@supabase/supabase-js`, `@supabase/ssr`) | `^2.49.1`, `^0.6.1` |
| Validation | Zod | `^3.24.2` |
| Charts | Recharts | `^2.15.1` |
| Icons | Lucide React | `^0.475.0` |
| Linting | ESLint (`eslint-config-next`) | `^9.39.5` |

---

## 4. Complete Application Structure

```text
app/
  layout.tsx                          # Root layout, theme bootstrap, metadata
  portfolio.css                       # Public site styles & MSR purple design tokens
  admin.css                           # Admin dashboard styles
  (public)/
    page.tsx                          # Main portfolio page (SSR/dynamic CMS fetch)
    certificates/page.tsx             # Dedicated /certificates gallery route
  (admin)/admin/
    page.tsx                          # Redirects to /admin/dashboard
    login/page.tsx                    # Standalone admin login + mobile guard
    (protected)/
      layout.tsx                      # Server-side auth + admin_users guard + sidebar
      dashboard/page.tsx              # CMS overview metrics & module links
      projects/page.tsx               # Projects CRUD & desktop/mobile frame editor
      certificates/page.tsx           # Certificates CRUD & file upload
      content/page.tsx                # General, Hero, About, Skills, Timeline, Framing
      appearance/page.tsx             # Branding colors, Intro, Navigation, SEO
      media/page.tsx                  # Supabase Storage Media Library
      analytics/page.tsx              # Recharts analytics dashboard
      settings/page.tsx               # Account & environment status
  api/
    auth/session/route.ts             # GET session status, POST sign-in, DELETE sign-out
    analytics/route.ts                # Public event ingestion + admin query
    admin/
      projects/route.ts               # GET/POST projects
      projects/[id]/route.ts          # PATCH/DELETE project
      certificates/route.ts           # GET/POST certificates
      certificates/[id]/route.ts      # PATCH/DELETE certificate
      content/route.ts                # GET/PUT portfolio_content keys
      framing/route.ts                # GET/PUT image_framing configs
      media/route.ts                  # GET/DELETE storage objects
      upload/route.ts                 # POST multipart file upload to portfolio-assets
components/
  portfolio/                          # 18 public UI components
  admin/                              # 7 admin dashboard managers & sidebar
  analytics/                          # Recharts visualizations
  framing/                            # Interactive FrameEditor component
lib/
  data/                               # defaults.ts, certificates.ts, portfolio.ts
  supabase/                           # client.ts, server.ts, auth.ts, env.ts, storage.ts
  analytics/                          # queries.ts
  validation/                         # schemas.ts (Zod)
  utils/                              # framing.ts
types/
  database.ts                         # Typed Supabase schema definitions
  css.d.ts
supabase/
  migrations/
    001_initial_schema.sql
    002_cms_and_certificates.sql
  seed.sql                            # Idempotent seed script
```

---

## 5. Frontend Implementation

The public application renders cleanly from server-fetched CMS data (`lib/data/portfolio.ts`) with automatic fallback to confirmed defaults (`lib/data/defaults.ts` and `lib/data/certificates.ts`):
- **Intro (`BinaryIntro.tsx`):** Matrix-inspired binary canvas rain in the MSR purple palette displaying `"WELCOME TO"`, `"Mariam Sayed"`, `"Digital Portfolio — crafted with clarity."`, and `"ENTER PORTFOLIO →"`. Appears on every fresh page load without Skip, Replay, or Escape bypass.
- **Navbar (`Navbar.tsx`):** Shrinkable/stretchable pill navbar displaying the `MSR` brand mark, section links (`ABOUT`, `SKILLS`, `PROJECTS`, `CERTIFICATES`, `TIMELINE`, `CONTACT`), light/dark theme toggle, and—when authenticated as admin—icon-only Crown (`/admin/dashboard`) and Logout controls. On `/certificates`, it streamlines to `MSR` + `BACK TO PORTFOLIO` + theme toggle + admin controls. Double-clicking `MSR` (or using the keyboard shortcut / accessible trigger) opens `AdminLoginModal.tsx`.
- **Hero (`HeroSection.tsx`):** Displays `"OPEN TO INTERNSHIPS"`, `"Mariam Sayed."`, rotating focus line, summary, `LINKEDIN` and `GITHUB` links, `EXPLORE PROJECTS` primary gradient CTA, `DOWNLOAD CV` (`/assets/portfolio-content/documents/Mariam-Sayed-Ramadan-CV.pdf`), and Mariam's portrait inside `FramedImage` + `TiltCard`.
- **About (`AboutSection.tsx`), Skills (`SkillsSection.tsx`), Projects (`ProjectsSection.tsx`), Certificates (`CertificatesSection.tsx` & `CertificatesGallery.tsx`), Timeline (`TimelineSection.tsx`), Contact (`ContactSection.tsx`), Footer (`FooterSection.tsx`).**

---

## 6. UI/UX and Design System

- **Palette:** Built around the MSR purple brand tokens (`#4922AE`, `#7044CB`, `#7444E3`, `#AC75FF`, `#D9BFFF`) with light-theme paper/ink surfaces and dark-theme obsidian/lavender surfaces in `app/portfolio.css`.
- **Typography:** Pairs editorial serif display headings (`Instrument Serif` / system serif fallback), clean sans-serif body copy (`Plus Jakarta Sans` / system sans), and monospace metadata labels (`JetBrains Mono` / monospace).
- **Button Contrast:** Primary purple gradient buttons (`Explore Projects`, `Manage Projects`, `Sign Out`, etc.) use high-contrast light text (`#FFFFFF`) across default, hover, focus-visible, active, and disabled states in both Light and Dark themes.
- **Theme Switching:** Persistent light/dark toggle synchronized across the intro screen, public portfolio, and certificates gallery.

---

## 7. Interactive Components and Animations

- **Interactive Background (`AmbientBackground.tsx`):** Canvas-based constellation grid and node network with subtle mouse attraction/parallax, paused when hidden or when `prefers-reduced-motion: reduce` is active.
- **Custom Cursor (`CustomCursor.tsx`):** Smooth pointer-tracking ring and dot rendered above the intro and main site on fine-pointer devices, automatically disabled on coarse/touch devices.
- **3D Tilt (`TiltCard.tsx`):** Real pointer-tracking 3D perspective tilt via `requestAnimationFrame` applied to the Hero portrait, Certificate cards, and both Contact cards (`Email` and `LinkedIn`), with smooth reset on pointer leave and reduced-motion/touch fallbacks.
- **Skill Carousels (`SkillsSection.tsx`):** 4 grouped skill categories rendered as continuous horizontal animated carousels, pausing/adapting cleanly under `prefers-reduced-motion`.
- **Frame Editor (`FrameEditor.tsx` & `FramedImage.tsx`):** Pointer-Events drag-and-zoom framing editor with exact target frame dimensions (`320x400` desktop / `260x325` mobile for 4:5 portrait, plus project frames), minimum zoom clamping so no empty frame area appears, and persisted coordinates in `image_framing`.

---

## 8. Responsive Design

Tested across `320px`, `375px`, `768px`, `1024px`, `1440px`, and `1920px` viewports:
- Mobile navigation switches cleanly to a compact toggle menu.
- `/certificates` converts its desktop category sidebar into a responsive category selector on narrow viewports.
- Contact section renders two vertical cards (`Email` and `LinkedIn`) side-by-side on desktop and stacked cleanly on mobile.
- Admin login modal displays a clear desktop-only notice on mobile viewports without exposing an unusable dashboard UI.
- Verified `0` horizontal overflow (`scrollWidth <= clientWidth`) at all 6 tested widths.

---

## 9. Supabase Architecture

- **Project Reference:** `byhhkqiblbtzqbwapxdh` (`eu-central-1`, `https://byhhkqiblbtzqbwapxdh.supabase.co`).
- **SSR & Browser Clients:** `lib/supabase/server.ts` uses `@supabase/ssr` with Next.js `cookies()` for authenticated server components and API routes; `lib/supabase/client.ts` provides the browser client using only `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
- **Graceful Fallback:** `lib/supabase/env.ts` checks configuration so local/offline environments without credentials fall back cleanly to `lib/data/defaults.ts`.

---

## 10. Database Schema and Relationships

Defined across `supabase/migrations/001_initial_schema.sql` and `supabase/migrations/002_cms_and_certificates.sql`:
1. **`admin_users`**: `id` (UUID FK to `auth.users`), `email`, `role`, `is_active`, `created_at`.
2. **`projects`**: `id`, `slug` (unique), `title`, `description`, `category`, `technologies` (`text[]`), `image_url`, `image_alt`, `repo_url`, `demo_url`, `download_url`, `external_url`, `featured`, `published`, `display_order`, `created_at`, `updated_at`.
3. **`certificates`**: `id`, `slug` (unique), `title`, `issuer`, `category`, `issue_date` (nullable), `description` (nullable), `file_url`, `preview_url`, `verification_url` (nullable), `featured`, `published`, `display_order`, `created_at`, `updated_at`.
4. **`portfolio_content`**: `key` (PK), `value` (JSONB), `updated_at`, `updated_by` (FK to `admin_users`). Stores `general`, `hero`, `about`, `skills`, `timeline`, `contact`, `footer`, `branding`, `intro`, `navigation`, `seo`, and `appearance`.
5. **`image_framing`**: `id`, `target_type` (`hero` | `project` | `about`), `target_id`, `viewport` (`desktop` | `mobile`), `zoom`, `offset_x`, `offset_y`, `updated_at`. Unique constraint on `(target_type, target_id, viewport)`.
6. **`analytics_events`**: `id`, `event_type`, `path`, `target_slug`, `referrer`, `viewport_width`, `created_at`.

---

## 11. Authentication and Authorization

- Real **Supabase Auth** password sign-in (`POST /api/auth/session`) and sign-out (`DELETE /api/auth/session`) backed by HTTP-only SSR session cookies.
- Server-side helper `requireAdmin()` in `lib/supabase/auth.ts` verifies both a valid Supabase Auth user (`supabase.auth.getUser()`) and an active row in `public.admin_users` (`is_active = true`).
- Protected layout `app/(admin)/admin/(protected)/layout.tsx` redirects unauthenticated or non-admin requests to `/admin/login`.
- Public registration is disabled; no credentials are hardcoded in source code.

---

## 12. RLS and Security

- **Public Read, Admin Write:** RLS is enabled on all tables. Public (`anon`) callers can only `SELECT` published `projects` (`published = true`), published `certificates` (`published = true`), `portfolio_content`, and `image_framing`, and can `INSERT` into `analytics_events`.
- **Admin Enforcement:** `is_active_admin()` SQL helper checks `auth.uid()` against `public.admin_users` with `is_active = true` for all `INSERT`, `UPDATE`, and `DELETE` policies.
- **Input Validation:** All API routes validate payloads with Zod (`lib/validation/schemas.ts`) and restrict URLs to `https:`, `mailto:`, or safe relative paths.
- **No Secret Leakage:** Service-role keys are not required or exposed to client bundles; `.env.local` is gitignored.

---

## 13. Storage Architecture

- **Bucket:** `portfolio-assets` (public read for published portfolio media, authenticated active-admin write/delete via Storage RLS policies).
- **Upload Validation:** `POST /api/admin/upload` validates file MIME types (PNG, JPEG, WebP, SVG, PDF) and file size limits before uploading to `portfolio-assets` and returning the public URL.
- **Media Library (`MediaManager.tsx`):** Lists stored assets, previews images, and allows safe deletion by active admins.

---

## 14. CMS and Admin Dashboard

All CMS modules are accessible under `/admin/*`:
- **Overview (`/admin/dashboard`):** Live counts of published projects, certificates, 30-day page views, Supabase connection status, and quick module navigation.
- **Projects (`/admin/projects`):** Full CRUD, ordering, featured/published toggles, technology tags, links, image upload, and desktop/mobile `FrameEditor`.
- **Certificates (`/admin/certificates`):** Full CRUD, category assignment, featured/published toggles, file/preview upload, and ordering.
- **Content & Skills (`/admin/content`):** Manage General Settings, Hero, About, 4 Skill Groups & Skills, Timeline entries, Contact & Social links, Footer, and Hero Portrait Framing (`4:5` desktop/mobile).
- **Branding & SEO (`/admin/appearance`):** Configure brand colors, theme defaults, Intro copy/settings, Navigation visibility/labels, and SEO metadata.
- **Media Library (`/admin/media`):** Upload, inspect, copy URLs, and delete files in `portfolio-assets`.
- **Analytics (`/admin/analytics`):** Separate analytics dashboard powered by Recharts (`AnalyticsCharts.tsx`) showing real `analytics_events` trends without fabricated historical metrics.
- **Settings (`/admin/settings`):** Session and platform status overview.

---

## 15. API Routes and Server-Side Logic

- `GET/POST/DELETE /api/auth/session`: Session inspection, Supabase Auth login, and cookie-clearing logout.
- `POST/GET /api/analytics`: Privacy-conscious event ingestion (`page_view`, `project_click`, `certificate_view`, `social_click`, `cv_download`) and admin-only aggregated queries (`lib/analytics/queries.ts`).
- `GET/POST /api/admin/projects` & `PATCH/DELETE /api/admin/projects/[id]`: Admin-guarded project CRUD with `revalidatePath('/')`.
- `GET/POST /api/admin/certificates` & `PATCH/DELETE /api/admin/certificates/[id]`: Admin-guarded certificate CRUD with `revalidatePath('/')` and `revalidatePath('/certificates')`.
- `GET/PUT /api/admin/content`: Admin-guarded `portfolio_content` updates with cache revalidation.
- `GET/PUT /api/admin/framing`: Admin-guarded `image_framing` persistence.
- `POST /api/admin/upload` & `GET/DELETE /api/admin/media`: Admin-guarded Supabase Storage operations.

---

## 16. All Implemented Features

1. Binary/Matrix purple-themed intro on every fresh page load (no Skip/Replay/Escape bypass).
2. Shrinkable/stretchable `MSR` pill navbar with theme toggle, responsive mobile menu, double-click admin modal trigger, and authenticated Crown/Logout icons.
3. Hero with `"OPEN TO INTERNSHIPS"`, LinkedIn/GitHub links, `EXPLORE PROJECTS` CTA, `DOWNLOAD CV` (`/assets/portfolio-content/documents/Mariam-Sayed-Ramadan-CV.pdf`), and 3D-tilted framed portrait.
4. About & Timeline sections with interactive hover states.
5. 4 continuous animated Skill Carousels with reduced-motion support.
6. 6 real Projects with screenshots, stack badges, and verified action links (Repository / Demo / External).
7. Featured Certificates homepage section + dedicated `/certificates` gallery with 24 certificates, category sidebar with counts, no search bar, and streamlined return navbar.
8. Two vertical 3D-tilted Contact cards (`Email` and `LinkedIn`).
9. Subtle footer attribution (`© 2026 Omar Abdelaziz`) with zero hover/focus decoration.
10. Full-stack Supabase CMS, Media Library, Frame Editor, and Recharts Analytics.

---

## 17. Testing Strategy and Actual Results

| Check | Command / Scope | Result |
| --- | --- | --- |
| TypeScript | `npm run typecheck` (`tsc --noEmit`) | **PASS** (exit code 0) |
| ESLint | `npm run lint` (`next lint`) | **PASS** (exit code 0) |
| Production Build | `npm run build` (`next build`) | **PASS** (`13/13` routes + middleware compiled) |
| Headless Chrome E2E | Intro, Home, Theme Toggle, `/certificates` (24 cards, 7 categories, no search) | **PASS** (`0` console errors, `0` page errors, `0` failed requests, `0` broken images) |
| Live Auth & CMS E2E | `POST /api/auth/session` -> Crown/Logout icons -> 7 `/admin/*` routes HTTP `200` -> `PUT /api/admin/content` HTTP `200` | **PASS** (`isAdmin: true`, `cmsWrite.ok: true`) |
| Responsive Overflow | `320px`, `375px`, `768px`, `1024px`, `1440px`, `1920px` | **PASS** (`overflow: false` at all 6 widths) |

---

## 18. Performance and Accessibility

- **Accessibility:** Semantic landmarks (`header`, `nav`, `main`, `section`, `footer`), skip link, single `h1` per page, keyboard-accessible controls, visible `:focus-visible` rings, `prefers-reduced-motion: reduce` support across intro, background, cursor, tilt, and carousels, and WCAG AA contrast on purple brand buttons.
- **Performance:** Canvas animations pause when tabs are hidden; touch devices bypass custom cursor and heavy tilt; Next.js App Router server-renders public pages with `revalidatePath` on CMS edits.

---

## 19. Dependencies and Configuration

- Runtime dependencies (`package.json`): `next`, `react`, `react-dom`, `@supabase/ssr`, `@supabase/supabase-js`, `lucide-react`, `recharts`, `zod`.
- Dev dependencies: `typescript`, `@types/node`, `@types/react`, `@types/react-dom`, `eslint`, `eslint-config-next`.
- Unused dependencies: None.

---

## 20. Cleanup Summary

During Phase 2 cleanup:
- Removed temporary `scratch/` PNG artifacts and redundant `.gitkeep` files (`css/.gitkeep`, `data/.gitkeep`, `js/components/.gitkeep`).
- Removed unused `.preview-banner*` CSS rules from `app/portfolio.css`.
- Updated `.gitignore` to exclude `tsconfig.tsbuildinfo` and `scratch/`.
- Preserved legacy reference files (`index.html`, `design-preview.html`, `Day-06/`, `Day-07/`, `supabase/migrations/`, and `D:\Mariam-Portfolio-Handoff`).

---

## 21. Deployment Architecture

- **Source Control:** GitHub repository `EngOmarAbd-Elaziz/Mariam-Portfolio` (`main` branch).
- **Hosting:** Vercel Next.js Production deployment connected to the GitHub repository.
- **Backend:** Managed Supabase project (`byhhkqiblbtzqbwapxdh`, `eu-central-1`) providing PostgreSQL, Auth, and `portfolio-assets` Storage.

---

## 22. Environment Variables

Required environment variable names (values stored securely in `.env.local` and Vercel Project Environment Variables, **never committed**):
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `NEXT_PUBLIC_SITE_URL`

---

## 23. Known Limitations

- Initial admin user uses a temporary password configured in Supabase Auth; the owner should rotate the password after first production login.
- Analytics charts begin empty/minimal until real production traffic accumulates in `analytics_events`.

---

## 24. Future Improvements

- Add multi-admin role management UI in `/admin/settings` if additional editors are ever needed.
- Add automated scheduled Supabase database backups and Playwright CI workflow on pull requests.

---

## 25. Final Project Status

The Mariam Sayed Portfolio is **feature-complete, QA-verified, documented, and ready for production delivery** across GitHub and Vercel.
