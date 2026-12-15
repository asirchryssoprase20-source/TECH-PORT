import { NextResponse } from "next/server";
import { readFile } from "fs/promises";
import { join } from "path";
import { prisma } from "@/lib/prisma";
import { certificates as seed } from "@/lib/content";
import { supabaseAdmin } from "@/lib/supabase";

export const runtime = "nodejs";
// GET /api/certificates/<slug> (inline view only, no download): only certificates flagged public are served. Everything else is 404.
export async function GET(req: Request, { params }: { params: { slug: string } }) {
  let cert: { filePath: string | null; isPublic: boolean } | null | undefined;
  try { cert = process.env.DATABASE_URL ? await prisma.certificate.findUnique({ where: { slug: params.slug } }) : seed.find(c => c.slug === params.slug); }
  catch { cert = seed.find(c => c.slug === params.slug); }
  if (!cert?.isPublic || !cert.filePath) return NextResponse.json({ error: "Not found" }, { status: 404 });

  if (process.env.SUPABASE_SERVICE_ROLE_KEY && process.env.NEXT_PUBLIC_SUPABASE_URL) {
    const { data, error } = await supabaseAdmin().storage.from("certificates").createSignedUrl(cert.filePath, 60);
    if (data?.signedUrl) return NextResponse.redirect(data.signedUrl);
    console.error(error);
  }
  // Local dev fallback: stream from the repo's seed-assets (never inside /public)
  try {
    const file = await readFile(join(process.cwd(), "seed-assets", "certificates", cert.filePath.split("/").pop()!));
    return new NextResponse(file, { headers: { "Content-Type": "application/pdf", "Content-Disposition": `inline; filename="${params.slug}.pdf"`, "Cache-Control": "private, max-age=60" } });
  } catch { return NextResponse.json({ error: "Not found" }, { status: 404 }); }
}
