# Supabase & Netlify Deployment Guide

> **Status:** Migration files and Next.js build config are ready in the repository, but **no remote Supabase project or Netlify site has been configured yet**.

---

## 1. Environment Variables

Copy `.env.example` to `.env.local` for local development (never commit `.env.local`):

```env
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT_REF.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
SUPABASE_SERVICE_ROLE_KEY=YOUR_SUPABASE_SERVICE_ROLE_KEY
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

---

## 2. Database & Storage Setup (Supabase Dashboard)

1. Create a new project in [Supabase](https://supabase.com).
2. Open **SQL Editor** and execute the entire contents of `supabase/migrations/001_initial_schema.sql`.
   - Creates tables: `admin_users`, `portfolio_content`, `projects`, `image_framing_configs`, `analytics_events`.
   - Creates view: `analytics_daily_summary`.
   - Enables RLS and creates least-privilege policies + `public.is_admin()`.
   - Creates the `portfolio-assets` Storage bucket and admin-only write policies.

---

## 3. Creating the First Authorized Admin

Public registration is intentionally disabled. To create Mariam's admin account:

1. In Supabase Dashboard, go to **Authentication → Users → Add user → Create new user**.
2. Enter Mariam's email and a strong password, and copy the generated **User UID**.
3. Run the following in **SQL Editor** (substituting the real UID and email):

```sql
insert into public.admin_users (user_id, email, role, is_active)
values ('PASTE-USER-UUID-HERE', 'mariam@example.com', 'owner', true);
```

4. Start the app (`npm run dev`) and sign in at `/admin/login`.

---

## 4. Netlify Deployment (When Approved)

1. Connect the GitHub repository to Netlify.
2. Build command: `npm run build` | Publish directory: `.next` (configured in `netlify.toml`).
3. Add `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, and `NEXT_PUBLIC_SITE_URL` in **Site configuration → Environment variables**.
4. Verify `/`, `/admin/login`, and `/api/analytics` before sharing publicly.
