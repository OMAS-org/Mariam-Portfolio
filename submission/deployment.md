# Supabase & Vercel Deployment Guide

> **Status:** Remote Supabase project (`byhhkqiblbtzqbwapxdh`, `eu-central-1`) is provisioned, migrated, and seeded. Vercel production deployment is live and publicly accessible at https://mariam-sayed.vercel.app/.

---

## 1. Environment Variables

Copy `.env.example` to `.env.local` for local development (**never commit `.env.local`**):

```env
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT_REF.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_SUPABASE_PUBLISHABLE_OR_ANON_KEY
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

Configure the same variable names in **Vercel → Project Settings → Environment Variables** (with `NEXT_PUBLIC_SITE_URL` set to the active production URL).

---

## 2. Database & Storage Setup (Supabase)

1. Provision a Supabase project (active project ref: `byhhkqiblbtzqbwapxdh`, region: `eu-central-1`).
2. Apply migrations in order:
   - `supabase/migrations/001_initial_schema.sql` — creates `admin_users`, `portfolio_content`, `projects`, `image_framing_configs`, `analytics_events`, `analytics_daily_summary`, `public.is_admin()`, RLS policies, and the `portfolio-assets` Storage bucket.
   - `supabase/migrations/002_cms_and_certificates.sql` — adds `certificates` table, RLS policies, and certificate tracking support.
3. Seed verified initial portfolio content using `supabase/seed.sql` (idempotent `ON CONFLICT` upserts for 12 `portfolio_content` keys, 6 `projects`, and 24 `certificates`).

---

## 3. Creating / Managing Authorized Admins

Public registration is intentionally disabled. To authorize an admin user:

1. Create the user in **Supabase Dashboard → Authentication → Users → Add user**.
2. Copy the generated **User UID** and insert an active row into `public.admin_users`:

```sql
insert into public.admin_users (user_id, email, role, is_active)
values ('PASTE-USER-UUID-HERE', 'admin@example.com', 'owner', true);
```

3. Sign in at `/admin/login` or by double-clicking `MSR` in the desktop navbar. Rotate any temporary initial password after first login.

---

## 4. Vercel Production Deployment

1. Connect the GitHub repository (`OMAS-org/Mariam-Portfolio`, `main` branch) to Vercel (`nextjs` framework preset).
2. Build command: `npm run build` | Install command: `npm install`.
3. Ensure `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, and `NEXT_PUBLIC_SITE_URL` are set for `production` and `preview`.
4. Verify `/`, `/certificates`, `/admin/login`, and `/api/auth/session` return HTTP `200` on https://mariam-sayed.vercel.app/.
