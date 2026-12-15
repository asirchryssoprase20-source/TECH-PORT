-- Run AFTER `npm run db:push`, in the Supabase SQL editor.
-- Prisma connects with the postgres role (bypasses RLS). The public anon/authenticated API roles get NO table access.

alter table "Profile" enable row level security;
alter table "Project" enable row level security;
alter table "ProjectMedia" enable row level security;
alter table "Skill" enable row level security;
alter table "Education" enable row level security;
alter table "Experience" enable row level security;
alter table "Achievement" enable row level security;
alter table "Certificate" enable row level security;
alter table "ContactMessage" enable row level security;

-- Public read of portfolio content through the Supabase API (optional; the site itself reads via Prisma on the server).
create policy "public read profile" on "Profile" for select using (true);
create policy "public read projects" on "Project" for select using (published);
create policy "public read media" on "ProjectMedia" for select using (true);
create policy "public read skills" on "Skill" for select using (true);
create policy "public read education" on "Education" for select using (true);
create policy "public read experience" on "Experience" for select using (true);
create policy "public read achievements" on "Achievement" for select using (true);
create policy "public read public certificates" on "Certificate" for select using ("isPublic");
-- ContactMessage: no policies = nobody but the server can read or write.

-- Storage buckets
insert into storage.buckets (id, name, public) values ('media', 'media', true) on conflict (id) do nothing;
insert into storage.buckets (id, name, public) values ('certificates', 'certificates', false) on conflict (id) do nothing;
-- "certificates" is private with no policies: files are reachable only via short-lived signed URLs minted by /api/certificates/[slug].
-- "media" is public-read; uploads happen only server-side with the service-role key.
create policy "public read media files" on storage.objects for select using (bucket_id = 'media');
