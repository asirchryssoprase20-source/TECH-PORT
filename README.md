# Asir MJ Chryssoprase: portfolio

Next.js 14 (App Router) · React · TypeScript · Tailwind · Motion · GSAP · Lenis · Zod · Prisma · Supabase (PostgreSQL, Auth, Storage) · Resend · Vercel.

## Run locally
1. `npm install`
2. Copy `.env.example` to `.env.local` and fill it in (see below).
3. `npm run db:push` (creates tables), then run `supabase/setup.sql` in the Supabase SQL editor (RLS + storage buckets).
4. `npm run db:seed` (loads the verified content) and `npm run upload:certs` (puts the certificate PDFs in the **private** bucket).
5. Supabase dashboard > Authentication > Users > Add user, using the same email as `ADMIN_EMAIL`.
6. `npm run dev`. Site: http://localhost:3000, admin: http://localhost:3000/admin

Without any env vars the public site still renders from `lib/content.ts`, and certificate PDFs stream from `seed-assets/`. The contact form, admin and uploads need the database and Supabase.

## Deploy
1. Push to GitHub. 2. Import in Vercel. 3. Add every variable from `.env.example` (never prefix secrets with NEXT_PUBLIC_). 4. Set `NEXT_PUBLIC_SITE_URL` to your domain. 5. Deploy.

## Security model
- `/admin` and `/api/admin/*` are blocked by `middleware.ts` and re-checked in every handler: only the Supabase user whose email equals `ADMIN_EMAIL`.
- RLS is enabled on every table. ContactMessage has no policies. Prisma connects server-side only.
- The `certificates` bucket is private. `/api/certificates/<slug>` serves a 60-second signed URL only if the certificate is marked public. `seed-assets/` is outside `/public`.
- All admin and contact input is validated with Zod on the server. The contact form has a honeypot and a rate limit.
- The service-role key is used only in server files (`lib/supabase.ts`, upload route, script).

## Content decisions to review
- **Certificate dates**: ISRO certificate says 05.01.2026 to 19.01.2026. Your resume says 8 to 20 January. The site follows the certificate.
- **NPTEL Python** is private by default (prints roll number, scores, photo). Flip "Public" in /admin to show it.
- **NPTEL Introduction to IoT** is on your resume but no PDF was supplied. It is listed as "Available on request". Upload the PDF in /admin, then publish.
- **Resume PDF** still contains the broken LinkedIn link (`...chryssoprase-undefined-34637a455`) and lists WATTWAY X. Replace `public/resume/Asir-MJ-Chryssoprase-Resume.pdf` with a corrected file (or upload via /admin Profile).
- **Phone** is hidden (Profile > Show phone publicly). **CGPA, scores, roll numbers** are not on the site.
- **JARVIS, CHRX-01, R.I.F.T.** show marked "To be confirmed" blocks. ENIGMA has no component list yet; only parts visible in the photos and the screen text are described.
- Portrait is cropped from your selfie to keep the phone out of frame. Swap `public/images/portrait.webp` for a plain-background photo when you have one.
- Not installed or run here (no network in my sandbox): run `npm install && npm run build` once and send me any error.
