import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/supabase";
import { resources, schemaFor } from "@/lib/admin-resources";

export const runtime = "nodejs";
type P = { params: { resource: string } };
const delegate = (name: string) => (prisma as any)[resources[name].model];

export async function GET(_: Request, { params }: P) {
  if (!(await requireAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!resources[params.resource]) return NextResponse.json({ error: "Unknown resource" }, { status: 404 });
  const order = params.resource === "messages" ? { createdAt: "desc" } : { id: "asc" };
  return NextResponse.json(await delegate(params.resource).findMany({ orderBy: order }));
}

export async function POST(req: Request, { params }: P) {
  if (!(await requireAdmin())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const r = resources[params.resource];
  if (!r || params.resource === "messages") return NextResponse.json({ error: "Not allowed" }, { status: 404 });
  const parsed = schemaFor(r).safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Invalid input", fields: parsed.error.flatten().fieldErrors }, { status: 400 });
  try {
    const row = await delegate(params.resource).create({ data: parsed.data });
    revalidatePath("/", "layout");
    return NextResponse.json(row, { status: 201 });
  } catch (e: any) { return NextResponse.json({ error: e.code === "P2002" ? "That value already exists" : "Could not save" }, { status: 400 }); }
}
