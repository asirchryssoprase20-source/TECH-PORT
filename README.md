# TECH PORT — Gothic Glass (React)

Personal engineering portfolio for **Asir MJ Chryssoprase**, built with React, Vite and Framer Motion.

## Project structure

```
TECH-PORT-v3/
  index.html                 Page shell, SEO and social metadata
  package.json               Dependencies and scripts
  vite.config.js             Build config (base "./" for GitHub Pages)
  public/                    Files served as-is
    assets/images/           profile.jpg, ENIGMA photos
    assets/certificates/     Real certificate PDFs
  src/
    main.jsx                 Entry point
    App.jsx                  Page layout and scroll progress
    data.js                  ALL CONTENT: projects, skills, timeline, certificates  [EDIT HERE]
    components/
      Background.jsx         Aurora, particle network, cursor spotlight
      Nav.jsx                Floating glass nav, active section, mobile menu
      Hero.jsx               Headline sheen, identity card with 3D tilt, marquee
      Sections.jsx           About, Projects, Skills, Experience, Certificates, Contact
    styles/global.css        Colours (:root), glass system, animations, responsive rules
  dist/                      Built static site (created by `npm run build`)
```

## Run locally

You need Node.js 18 or newer.

```bash
npm install
npm run dev
```
Open the address the terminal shows (usually http://localhost:5173).

## Build

```bash
npm run build
```
This creates the `dist/` folder, which is the finished static site.

## Publish on GitHub Pages (recommended: GitHub Actions)

1. Create a public repository, for example `TECH-PORT`, and push this project to it.
2. Add this file as `.github/workflows/deploy.yml`:

```yaml
name: Deploy to GitHub Pages
on:
  push:
    branches: [main]
permissions:
  contents: read
  pages: write
  id-token: write
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: npm
      - run: npm ci
      - run: npm run build
      - uses: actions/upload-pages-artifact@v3
        with:
          path: dist
  deploy:
    needs: build
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - id: deployment
        uses: actions/deploy-pages@v4
```

3. In the repository, go to **Settings → Pages** and set **Source** to **GitHub Actions**.
4. Push to `main`. The site will be at `https://YOUR-USERNAME.github.io/TECH-PORT/`.

**Simpler alternative (no Actions):** run `npm run build`, then upload the *contents* of `dist/` to a `gh-pages` branch, and set Pages to deploy from that branch.

## Infrastructure / backend details

Stored in `.env` (loaded by `src/config.js`). Nothing here is shown in the UI.

| Item | Value |
|---|---|
| Website folder (this PC) | `C:\Users\USER\OneDrive\Desktop\TECH-PORT-v3` |
| GitHub repository | <https://github.com/asirchryssoprase20-source/TECH-PORT> |
| GitHub Pages URL | `https://asirchryssoprase20-source.github.io/TECH-PORT/` |
| Certificates/photos repo | <https://github.com/asirchryssoprase20-source/ASIR-CHRSSO-PRASE-certificates-photos-project-projects> |
| Supabase dashboard | <https://supabase.com/dashboard/project/nbwawwtwpikfyunyfpvq> |
| Supabase project URL | `https://nbwawwtwpikfyunyfpvq.supabase.co` |
| Supabase reference ID | `nbwawwtwpikfyunyfpvq` |
| Supabase key | Publishable key in `.env` (`VITE_SUPABASE_ANON_KEY`) |
| Framework | React 18 + Vite 5 (JavaScript/JSX, static SPA) |
| Libraries | Framer Motion 11, Lucide React, plain CSS |
| Backend | Supabase (Postgres / Auth / Storage) |
| Hosting | GitHub Pages + Vercel + Cloudflare Pages (static build in `dist/`) |
| Live — GitHub Pages | <https://asirchryssoprase20-source.github.io/TECH-PORT/> |
| Live — Vercel | <https://tech-port-three.vercel.app> |
| Live — Cloudflare Pages (Git) | <https://tech-port-git.pages.dev> |

`src/lib/supabase.js` is a tiny dependency-free Supabase REST client. Import it
only in code that needs data; the current pages never import it, so the UI is
unchanged. It needs `VITE_SUPABASE_ANON_KEY` in `.env` before it can talk to
Supabase.

## Customising

| What | Where |
|---|---|
| Colours | `:root` in `src/styles/global.css` |
| Projects, status, tech | `projects` in `src/data.js` |
| Skill levels | `skillGroups` in `src/data.js` (levels: Learning, Basic, Working) |
| Timeline | `timeline` in `src/data.js` |
| Certificates | `certificates` in `src/data.js`. Add the PDF to `public/assets/certificates/` |
| Email, GitHub, tagline | `site` in `src/data.js` |
| Photos | Replace files in `public/assets/images/` (keep the same names, or update `data.js`) |
| Particle density | `COUNT` and `LINK` in `src/components/Background.jsx` |

## Performance and accessibility

- Particle count drops on phones, the device pixel ratio is capped, and the animation pauses when the tab is hidden.
- `prefers-reduced-motion` turns off decorative movement, the marquee, the particles and the sheen.
- Tilt and cursor effects only run on devices with a mouse.
- Keyboard navigation works throughout, and the PDF preview closes with Escape.
- Animations are GPU-friendly (transform and opacity). No heavy 3D libraries are used.

## Notes

- Only real certificates appear. The ISRO internship certificate is a placeholder until you supply the file.
- Project statuses are honest: "In development" or "Prototype". Nothing is marked finished unless it is.
- Internship department and activities are placeholders on the Experience card.
