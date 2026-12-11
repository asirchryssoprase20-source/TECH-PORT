/* ==========================================================================
   Minimal Supabase REST client (no extra dependency).
   Import it only where you actually need data, so the current UI is
   unaffected:
     import { from, isSupabaseConfigured } from "./lib/supabase.js";
     const rows = await from("projects").select("*");
   ========================================================================== */

import { projectConfig } from "../config.js";

const { url, anonKey } = projectConfig.supabase;

export const isSupabaseConfigured = Boolean(url && anonKey);

/* Set a signed-in user's JWT here after auth so queries run as that user. */
let accessToken = null;
export function setAccessToken(token) {
  accessToken = token || null;
}

function buildHeaders(extra = {}) {
  const headers = {
    apikey: anonKey,
    "Content-Type": "application/json",
    ...extra,
  };

  // Publishable keys (sb_publishable_…) go in `apikey` only.
  // Legacy anon keys are JWTs and are also sent as the bearer token.
  const bearer = accessToken || (anonKey.startsWith("eyJ") ? anonKey : null);
  if (bearer) headers.Authorization = `Bearer ${bearer}`;

  return headers;
}

export async function supabaseFetch(path, options = {}) {
  if (!isSupabaseConfigured) {
    throw new Error(
      "Supabase is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to .env, then restart the dev server.",
    );
  }

  const res = await fetch(`${url}${path}`, {
    ...options,
    headers: buildHeaders(options.headers),
  });

  const text = await res.text();
  let data = null;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    data = text;
  }

  if (!res.ok) {
    throw new Error(data?.message || `Supabase request failed (${res.status})`);
  }
  return data;
}

export function from(table) {
  return {
    select: (columns = "*") =>
      supabaseFetch(`/rest/v1/${table}?select=${encodeURIComponent(columns)}`),
    insert: (rows) =>
      supabaseFetch(`/rest/v1/${table}`, {
        method: "POST",
        headers: { Prefer: "return=representation" },
        body: JSON.stringify(rows),
      }),
    update: (values, filter = "") =>
      supabaseFetch(`/rest/v1/${table}?${filter}`, {
        method: "PATCH",
        headers: { Prefer: "return=representation" },
        body: JSON.stringify(values),
      }),
    remove: (filter) =>
      supabaseFetch(`/rest/v1/${table}?${filter}`, { method: "DELETE" }),
  };
}
