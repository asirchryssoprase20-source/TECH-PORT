import { NextResponse } from "next/server";
import { requireAdmin, supabaseAdmin } from "@/lib/supabase";

export const runtime = "nodejs";
const rules = { media: { types: ["image/jpeg", "image/png", "image/webp", "image/avif"], max: 8_000_000 }, certificates: { types: ["application/pdf"], max: 10_000_000 } } as const;

export async function POST(req: Request) {
  if (!(await requireAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const form = await req.formData();
  const file = form.get("file"); const bucket = String(form.get("bucket")) as keyof typeof rules;
  if (!(file instanceof File) || !rules[bucket]) return NextResponse.json({ error: "Bad request" }, { status: 400 });
  if (!(rules[bucket].types as readonly string[]).includes(file.type) || file.size > rules[bucket].max) return NextResponse.json({ error: "Unsupported file type or file too large" }, { status: 400 });
  const safe = file.name.toLowerCase().replace(/[^a-z0-9._-]+/g, "-");
  const path = `${Date.now()}-${safe}`;
  const { error } = await supabaseAdmin().storage.from(bucket).upload(path, Buffer.from(await file.arrayBuffer()), { contentType: file.type });
  if (error) return NextResponse.json({ error: "Upload failed" }, { status: 500 });
  return NextResponse.json({ path });
}
