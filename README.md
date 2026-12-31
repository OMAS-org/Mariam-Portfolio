# Mariam Sayed — Portfolio & CMS

Personal portfolio and full-stack Content Management System for **Mariam Sayed** (Computer Science student at Cairo University, focused on backend development, AI integration, and software testing).

## Tech Stack

- **Framework:** Next.js 15 (App Router, TypeScript strict mode)
- **Styling:** Custom CSS with MSR purple design tokens (`#4922AE`, `#7044CB`, `#7444E3`, `#AC75FF`, `#D9BFFF`), light & dark themes
- **Backend:** Supabase (PostgreSQL, Auth, Storage, Row Level Security)
- **Validation & Charts:** Zod, Recharts, Lucide React

## Key Features

- **Public Portfolio (`/`):**
  - Purple binary/Matrix intro on every fresh page load
  - Shrinkable/stretchable `MSR` pill navbar with light/dark theme toggle and responsive mobile menu
  - Interactive constellation canvas background & fine-pointer custom cursor
  - Hero with 3D-tilted framed portrait, LinkedIn/GitHub links, and public CV download
  - About, 4 continuous animated Skill Carousels, 6 Projects, Featured Certificates, Timeline, and 2 vertical 3D-tilted Contact cards
- **Certificates Gallery (`/certificates`):**
  - 24 certificates with category sidebar filtering, counts, and original PDF/image previews
- **Admin Dashboard (`/admin/dashboard`):**
  - Protected via Supabase Auth + `public.admin_users` RLS & server-side `requireAdmin()`
  - Double-click `MSR` in the navbar (desktop) to open the admin sign-in modal
  - Manage Projects (+ Desktop/Mobile `FrameEditor`), Certificates, Content & Skills, Branding/Intro/Nav/SEO, Media Library (`portfolio-assets`), and Recharts Analytics

## Local Development

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env.local` and configure:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `NEXT_PUBLIC_SITE_URL`
3. Run development server:
   ```bash
   npm run dev
   ```
4. Verification commands:
   ```bash
   npm run typecheck
   npm run lint
   npm run build
   ```

## Architecture & Documentation

- Final Report: [`docs/final-project/FINAL-PROJECT-REPORT.md`](docs/final-project/FINAL-PROJECT-REPORT.md) & [`docs/final-project/FINAL-PROJECT-REPORT.pdf`](docs/final-project/FINAL-PROJECT-REPORT.pdf)
- Presentation: [`docs/final-project/Mariam-Sayed-Portfolio-Presentation.pptx`](docs/final-project/Mariam-Sayed-Portfolio-Presentation.pptx)
- Supabase Migrations: [`supabase/migrations/`](supabase/migrations/)

## Deployment

Deployed on **Vercel** (Next.js App Router) connected to **Supabase** (`eu-central-1`). Configure `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, and `NEXT_PUBLIC_SITE_URL` in Vercel Environment Variables before deploying.
