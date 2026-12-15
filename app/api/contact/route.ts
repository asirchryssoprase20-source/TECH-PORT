import { NextResponse } from "next/server";
import { Resend } from "resend";
import { contactSchema } from "@/lib/validation";
import { prisma } from "@/lib/prisma";

export const runtime = "nodejs";
const hits = new Map<string, number[]>(); // simple per-instance rate limit: 5 / 10 min / IP

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0] ?? "local";
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter(t => now - t < 600_000);
  if (recent.length >= 5) return NextResponse.json({ error: "Too many messages. Try again in a few minutes." }, { status: 429 });
  hits.set(ip, [...recent, now]);

  const parsed = contactSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Invalid input", fields: parsed.error.flatten().fieldErrors }, { status: 400 });
  const { website, ...d } = parsed.data;
  if (website) return NextResponse.json({ ok: true }); // bot: pretend success

  try {
    await prisma.contactMessage.create({ data: { name: d.name, email: d.email, subject: d.subject || null, message: d.message } });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Could not save your message. Please email me directly." }, { status: 500 });
  }
  if (process.env.RESEND_API_KEY) {
    try {
      await new Resend(process.env.RESEND_API_KEY).emails.send({
        from: process.env.CONTACT_FROM_EMAIL ?? "Portfolio <onboarding@resend.dev>",
        to: process.env.CONTACT_TO_EMAIL ?? "asir.chryssoprase.20@gmail.com",
        replyTo: d.email,
        subject: `Portfolio message: ${d.subject || d.name}`,
        text: `From: ${d.name} <${d.email}>\n\n${d.message}`,
      });
    } catch (e) { console.error("Email failed (message is saved):", e); }
  }
  return NextResponse.json({ ok: true });
}
