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

function buildHeaders(extra = {}) {
  return {
    apikey: anonKey,
    Authorization: `Bearer ${anonKey}`,
    "Content-Type": "application/json",
    ...extra,
  };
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
