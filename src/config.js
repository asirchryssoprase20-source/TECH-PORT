/* ==========================================================================
   PROJECT / BACKEND CONFIG
   Infrastructure details only — nothing here is rendered by the UI.
   Values come from .env (VITE_*). The fallbacks below keep the build working
   when no .env is present (for example on GitHub Actions).
   ========================================================================== */

const env = import.meta.env ?? {};

const GITHUB_OWNER = "asirchryssoprase20-source";
const GITHUB_REPO = "ASIR-CHRSSO-PRASE-certificates-photos-project-projects";
const SUPABASE_REF = env.VITE_SUPABASE_PROJECT_REF || "nbwawwtwpikfyunyfpvq";
const SUPABASE_URL = env.VITE_SUPABASE_URL || `https://${SUPABASE_REF}.supabase.co`;

export const projectConfig = {
  name: "TECH PORT",
  version: "3.0.0",

  /* 1. Website folder on the developer's computer */
  local: {
    folder: env.VITE_PROJECT_PATH || "C:\\Users\\USER\\OneDrive\\Desktop\\TECH-PORT-v3",
  },

  /* 2. GitHub */
  github: {
    owner: GITHUB_OWNER,
    repository: GITHUB_REPO,
    branch: env.VITE_GITHUB_BRANCH || "main",
    url:
      env.VITE_GITHUB_REPO ||
      `https://github.com/${GITHUB_OWNER}/${GITHUB_REPO}`,
    profileUrl: `https://github.com/${GITHUB_OWNER}`,
    pagesUrl: `https://${GITHUB_OWNER.toLowerCase()}.github.io/${GITHUB_REPO}/`,
  },

  /* 3. Supabase (project URL + reference ID; anon key stays in .env) */
  supabase: {
    projectRef: SUPABASE_REF,
    url: SUPABASE_URL,
    dashboardUrl:
      env.VITE_SUPABASE_DASHBOARD_URL ||
      `https://supabase.com/dashboard/project/${SUPABASE_REF}`,
    anonKey: env.VITE_SUPABASE_ANON_KEY || "",
    configured: Boolean(SUPABASE_URL && env.VITE_SUPABASE_ANON_KEY),
  },

  /* 4. Framework / stack actually used by this project */
  framework: {
    type: "React single-page app (static, no server)",
    language: "JavaScript (JSX)",
    ui: "React 18.3",
    bundler: "Vite 5.4",
    animation: "Framer Motion 11",
    icons: "Lucide React",
    styling: "Plain CSS (src/styles/global.css)",
    node: ">=18",
    hosting: "GitHub Pages (static)",
    backend: "Supabase (Postgres, Auth, Storage, Edge Functions)",
  },
};

export const stack = [
  "React",
  "Vite",
  "JavaScript",
  "Framer Motion",
  "Lucide React",
  "CSS",
  "Supabase",
  "GitHub Pages",
];

export default projectConfig;
