# Asir MJ Chryssoprase: portfolio

Next.js 14 (App Router) · React · TypeScript · Tailwind · Motion · GSAP · Lenis · Zod · Prisma · Supabase (PostgreSQL, Auth, Storage) · Resend · Vercel.

## Live

| Host | URL | What it serves |
| --- | --- | --- |
| **Vercel** (primary) | https://asir-tech-port.vercel.app | The full app: pages, contact form, `/admin`, certificate files |
| Cloudflare Pages | https://tech-port.pages.dev | Redirect to Vercel (Pages cannot run a Next.js server) |
| GitHub Pages | https://asirchryssoprase20-source.github.io/TECH-PORT/ | Redirect to Vercel (Pages cannot run a Next.js server) |

Version 1 (static React + Vite) is preserved in git as tag `v1-static`.

## Run locally
1. `npm install`
2. Copy `.env.example` to `.env.local` and fill it in (see below).
3. `npm run db:push` (creates tables), then run `supabase/setup.sql` in the Supabase SQL editor (RLS + storage buckets).
4. `npm run db:seed` (loads the verified content) and `npm run upload:certs` (puts the certificate PDFs in the **private** bucket).
5. Supabase dashboard > Authentication > Users > Add user, using the same email as `ADMIN_EMAIL`.
6. `npm run dev`. Site: http://localhost:3000, admin: http://localhost:3000/admin

Without any env vars the public site still renders from `lib/content.ts`, and certificate PDFs stream from `seed-assets/`. The contact form, admin and uploads need the database and Supabase.

## Deploy
Vercel builds every push to `main` automatically (framework: Next.js). `.github/workflows/pages.yml` publishes the redirect page to GitHub Pages; Cloudflare Pages builds the same folder (`.github/pages`) on every push. Set `NEXT_PUBLIC_SITE_URL` to the Vercel domain and add the rest of `.env.example` (never prefix secrets with `NEXT_PUBLIC_`).

## Backend status
The public site renders from `lib/content.ts` on every page, so it needs no database.
Still missing for the database-backed features (contact form, `/admin`, uploads): `DATABASE_URL` / `DIRECT_URL` (Supabase database password), `SUPABASE_SERVICE_ROLE_KEY`, and optionally `RESEND_API_KEY`. Then run `npm run db:push`, `supabase/setup.sql`, `npm run db:seed`.

## Security model
- `/admin` and `/api/admin/*` are blocked by `middleware.ts` and re-checked in every handler: only the Supabase user whose email equals `ADMIN_EMAIL`.
- RLS is enabled on every table. ContactMessage has no policies. Prisma connects server-side only.
- The `certificates` bucket is private. `/api/certificates/<slug>` serves a 60-second signed URL only if the certificate is marked public. `seed-assets/` is outside `/public`.
- All admin and contact input is validated with Zod on the server. The contact form has a honeypot and a rate limit.
- The service-role key is used only in server files (`lib/supabase.ts`, upload route, script).

## Content decisions to review
- **Certificate dates**: ISRO certificate says 05.01.2026 to 19.01.2026. The site and `RESUME.docx` now both use 5-19 January 2026.
- **NPTEL certificates** are published in full: Python for Data Science (Jan-Feb 2025) and Introduction to Internet of Things (Jul-Oct 2026). Both documents show the roll number, scores and photograph. Run `npm run upload:certs` and update/seed the certificates table if the DB/Supabase backend is enabled later.
- **Resume PDF** was replaced on 20 December 2026 with the PDF exported from the corrected `RESUME.docx` (correct LinkedIn link, no WATTWAY X, SMOKE listed as Completed with its current Python/PySide6/SQLite stack and features, ISRO internship dates aligned to the certificate, NPTEL periods added, AutoCAD added under Tools). File: `public/resume/Asir-MJ-Chryssoprase-Resume.pdf`.
- **Phone** is hidden (Profile > Show phone publicly). **CGPA, scores, roll numbers** are not on the site.
- **WRAITH, CHRX-01** show marked "To be confirmed" blocks. ENIGMA has no component list yet; only parts visible in the photos and the screen text are described.
- Portrait is cropped from your selfie to keep the phone out of frame. Swap `public/images/portrait.webp` for a plain-background photo when you have one.
