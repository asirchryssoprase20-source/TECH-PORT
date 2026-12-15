import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/supabase";
import { resources, schemaFor } from "@/lib/admin-resources";

export const runtime = "nodejs";
type P = { params: { resource: string; id: string } };
const delegate = (name: string) => (prisma as any)[resources[name].model];

export async function PUT(req: Request, { params }: P) {
  if (!(await requireAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const r = resources[params.resource]; const id = Number(params.id);
  if (!r || !Number.isInteger(id)) return NextResponse.json({ error: "Not found" }, { status: 404 });
  const parsed = schemaFor(r).partial().safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Invalid input", fields: parsed.error.flatten().fieldErrors }, { status: 400 });
  try {
    const row = await delegate(params.resource).update({ where: { id }, data: parsed.data });
    revalidatePath("/", "layout");
    return NextResponse.json(row);
  } catch { return NextResponse.json({ error: "Could not save" }, { status: 400 }); }
}

export async function DELETE(_: Request, { params }: P) {
  if (!(await requireAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!resources[params.resource] || !Number.isInteger(Number(params.id))) return NextResponse.json({ error: "Not found" }, { status: 404 });
  try { await delegate(params.resource).delete({ where: { id: Number(params.id) } }); revalidatePath("/", "layout"); return NextResponse.json({ ok: true }); }
  catch { return NextResponse.json({ error: "Could not delete" }, { status: 400 }); }
}
