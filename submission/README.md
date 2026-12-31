# Mariam Sayed — Portfolio & CMS

Personal portfolio and full-stack Content Management System for **Mariam Sayed** (Computer Science student at Cairo University, focused on backend development, AI integration, and software testing).

## Project Links

| Resource | Link / Reference |
| --- | --- |
| **GitHub Repository** | https://github.com/OMAS-org/Mariam-Portfolio |
| **Live Production Deployment** | https://mariam-sayed.vercel.app/ |
| **Project Plan** | [`docs/project-plan.md`](docs/project-plan.md) |
| **Prompt Log** | [`docs/prompt-log.md`](docs/prompt-log.md) |
| **Final Report (Markdown / PDF)** | [`FINAL-PROJECT-REPORT.md`](docs/final-project/FINAL-PROJECT-REPORT.md) / [`FINAL-PROJECT-REPORT.pdf`](docs/final-project/FINAL-PROJECT-REPORT.pdf) |
| **Presentation** | [`Mariam-Sayed-Portfolio-Presentation.pptx`](docs/final-project/Mariam-Sayed-Portfolio-Presentation.pptx) |
| **Submission Audit** | [`FINAL-SUBMISSION-AUDIT.md`](FINAL-SUBMISSION-AUDIT.md) |

## Tech Stack

- **Framework:** Next.js 15 (`15.5.31` App Router), React 19, TypeScript (strict mode)
- **Styling:** Custom CSS + CSS Custom Properties (`app/portfolio.css`, `app/admin.css`, `css/tokens.css`) with MSR purple tokens (`#4922AE`, `#7044CB`, `#7444E3`, `#AC75FF`, `#D9BFFF`) and synchronized Light/Dark themes *(Tailwind CSS is intentionally not used)*
- **Backend & Database:** Supabase (PostgreSQL, Auth, Storage `portfolio-assets`, Row Level Security)
- **Validation, Charts & Icons:** Zod, Recharts, Lucide React
- **Hosting:** Vercel

## Key Features

- **Public Portfolio (`/`):**
  - Purple binary/Matrix intro on every fresh page load (no Skip/Replay/Escape bypass)
  - Shrinkable/stretchable `MSR` pill navbar with Light/Dark theme toggle and responsive mobile menu
  - Interactive constellation canvas background & fine-pointer custom cursor
  - Hero with 3D-tilted framed portrait (`4:5`), LinkedIn/GitHub links, and public CV download (`Mariam-Sayed-Ramadan-CV.pdf`)
  - About, 4 continuous animated Skill Carousels, 6 verified Projects, 4 Featured Certificates, Timeline, and 2 vertical 3D-tilted Contact cards (`Email`, `LinkedIn`)
- **Certificates Gallery (`/certificates`):**
  - 24 real certificates with category sidebar filtering, live counts, and original PDF/image previews
- **Admin Dashboard (`/admin/dashboard`):**
  - Protected via Supabase Auth + `public.admin_users` RLS & server-side `requireAdmin()`
  - Double-click `MSR` in the desktop navbar (or visit `/admin/login`) to open the sign-in modal
  - Manage Projects (+ Desktop/Mobile `FrameEditor`), Certificates, Content & Skills, Branding/Intro/Nav/SEO, Media Library (`portfolio-assets`), and Recharts Analytics

## Local Setup & Commands

1. **Install dependencies:**
   ```bash
   npm install
   ```
2. **Configure environment variables:**
   Copy `.env.example` to `.env.local` (never commit `.env.local`) and set:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `NEXT_PUBLIC_SITE_URL`
3. **Run development server:**
   ```bash
   npm run dev
   ```
4. **Run verification checks:**
   ```bash
   npm run typecheck
   npm run lint
   npm run build
   ```

## Deployment

Hosted on **Vercel** (`mariam-portfolio`) connected to **Supabase** (`eu-central-1`, ref `byhhkqiblbtzqbwapxdh`). See [`docs/final-project/deployment.md`](docs/final-project/deployment.md) for migration and admin setup details.
