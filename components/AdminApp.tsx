"use client";
import { useCallback, useEffect, useState } from "react";
import { createBrowserClient } from "@supabase/ssr";
import type { Field, Resource } from "@/lib/admin-resources";

type Row = Record<string, any>;
const toForm = (f: Field, v: any) => f.t === "list" ? (v ?? []).join("\n") : f.t === "date" ? (v ? String(v).slice(0, 10) : "") : f.t === "bool" ? !!v : (v ?? "");
const fromForm = (f: Field, v: any) => f.t === "list" ? String(v).split("\n").map(x => x.trim()).filter(Boolean) : f.t === "num" ? Number(v) : v;

export default function AdminApp({ resources }: { resources: Record<string, Resource> }) {
  const [tab, setTab] = useState("projects");
  const [rows, setRows] = useState<Row[]>([]);
  const [editing, setEditing] = useState<Row | null>(null); // {} = new
  const [msg, setMsg] = useState("");
  const r = resources[tab];

  const load = useCallback(async () => {
    const res = await fetch(`/api/admin/${tab}`); setRows(res.ok ? await res.json() : []);
  }, [tab]);
  useEffect(() => { setEditing(null); setMsg(""); load(); }, [load]);

  async function save(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget); const body: Row = {};
    for (const f of r.fields) { const v = f.t === "bool" ? fd.get(f.k) === "on" : fromForm(f, fd.get(f.k) ?? ""); body[f.k] = f.optional && v === "" ? null : v; }
    const isNew = editing && editing.id === undefined;
    const res = await fetch(isNew ? `/api/admin/${tab}` : `/api/admin/${tab}/${editing!.id}`, { method: isNew ? "POST" : "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    const j = await res.json();
    if (!res.ok) { setMsg(j.fields ? Object.entries(j.fields).map(([k, v]) => `${k}: ${v}`).join(" · ") : j.error); return; }
    setMsg("Saved."); setEditing(null); load();
  }
  async function remove(id: number) {
    if (!confirm("Delete this item? This cannot be undone.")) return;
    await fetch(`/api/admin/${tab}/${id}`, { method: "DELETE" }); load();
  }
  async function upload(f: Field, file: File, input: HTMLInputElement) {
    const fd = new FormData(); fd.append("file", file); fd.append("bucket", f.bucket!);
    const res = await fetch("/api/admin/upload", { method: "POST", body: fd }); const j = await res.json();
    if (!res.ok) { setMsg(j.error); return; }
    (input.form!.elements.namedItem(f.k) as HTMLInputElement).value = j.path; setMsg("File uploaded. Save the item to attach it.");
  }
  async function signOut() {
    await createBrowserClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!).auth.signOut(); window.location.href = "/admin/login";
  }
  const inp = "mt-1 w-full rounded-sm border border-rose bg-ivory px-3 py-2";

  return (
    <div className="min-h-screen bg-ivory text-ink">
      <header className="flex flex-wrap items-center gap-4 bg-burgundy px-6 py-4 text-cream">
        <h1 className="font-display text-xl">Portfolio admin</h1>
        <a href="/" className="text-sm underline">View site</a>
        <button onClick={signOut} className="ml-auto text-sm underline">Sign out</button>
      </header>
      <div className="mx-auto grid max-w-6xl gap-8 px-6 py-8 md:grid-cols-[200px_1fr]">
        <nav aria-label="Content types" className="flex flex-wrap gap-2 md:flex-col">
          {Object.entries(resources).map(([k, v]) => (
            <button key={k} onClick={() => setTab(k)} aria-current={tab === k} className={`px-3 py-2 text-left text-sm ${tab === k ? "bg-burgundy text-cream" : "hover:bg-cream"}`}>{v.label}</button>
          ))}
        </nav>
        <main>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-display text-2xl text-burgundy">{r.label}</h2>
            {tab !== "messages" && !(tab === "profile" && rows.length) && <button onClick={() => setEditing({})} className="bg-burgundy px-4 py-2 text-sm text-cream hover:bg-wine">Add new</button>}
          </div>
          {msg && <p role="status" className="mb-4 text-sm text-wine">{msg}</p>}
          {editing ? (
            <form onSubmit={save} className="space-y-4 border border-rose bg-cream p-5">
              {r.fields.map(f => (
                <label key={f.k} className="block text-sm">{f.t === "bool" ? null : f.label}
                  {f.t === "area" || f.t === "list" ? <textarea name={f.k} rows={f.t === "list" ? 4 : 5} defaultValue={toForm(f, editing[f.k])} className={inp} />
                  : f.t === "select" ? <select name={f.k} defaultValue={editing[f.k] ?? f.opts![0]} className={inp}>{f.opts!.map(o => <option key={o}>{o}</option>)}</select>
                  : f.t === "bool" ? <span className="flex items-center gap-2"><input type="checkbox" name={f.k} defaultChecked={toForm(f, editing[f.k]) as boolean} />{f.label}</span>
                  : <input name={f.k} type={f.t === "num" ? "number" : f.t === "date" ? "date" : "text"} defaultValue={toForm(f, editing[f.k]) as string} className={inp} />}
                  {f.t === "file" && <input type="file" accept={f.bucket === "media" ? "image/*" : "application/pdf"} onChange={e => e.target.files?.[0] && upload(f, e.target.files[0], e.target)} className="mt-2 text-xs" />}
                </label>
              ))}
              <div className="flex gap-3"><button className="bg-burgundy px-4 py-2 text-sm text-cream hover:bg-wine">Save changes</button><button type="button" onClick={() => setEditing(null)} className="px-4 py-2 text-sm underline">Cancel</button></div>
            </form>
          ) : rows.length === 0 ? <p className="text-sm">Nothing here yet. Run <code>npm run db:seed</code> to load the verified content, or add a new item.</p> : (
            <ul className="divide-y divide-rose border-y border-rose">
              {rows.map(row => (
                <li key={row.id} className="flex items-start gap-4 py-3">
                  <div className="min-w-0 flex-1">
                    <p className="font-medium">#{row.id} {String(row[r.titleKey])}{row.isPublic === false && " (private)"}{row.published === false && " (hidden)"}</p>
                    {tab === "messages" && <p className="mt-1 whitespace-pre-wrap text-sm"><a className="underline" href={`mailto:${row.email}`}>{row.email}</a> · {new Date(row.createdAt).toLocaleString("en-IN")}{row.subject ? ` · ${row.subject}` : ""}<br />{row.message}</p>}
                  </div>
                  <button onClick={() => setEditing(row)} className="text-sm underline">{tab === "messages" ? (row.read ? "Mark unread" : "Mark read") : "Edit"}</button>
                  {tab !== "profile" && <button onClick={() => remove(row.id)} className="text-sm text-wine underline">Delete</button>}
                </li>
              ))}
            </ul>
          )}
        </main>
      </div>
    </div>
  );
}
