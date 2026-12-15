"use client";
import { useState } from "react";
import { contactSchema } from "@/lib/validation";

export default function ContactForm() {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errors, setErrors] = useState<Record<string, string>>({}); const [serverErr, setServerErr] = useState("");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget; const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const p = contactSchema.safeParse(data);
    if (!p.success) { setErrors(Object.fromEntries(Object.entries(p.error.flatten().fieldErrors).map(([k, v]) => [k, v![0]]))); return; }
    setErrors({}); setState("sending");
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      const j = await res.json();
      if (!res.ok) { setServerErr(j.error ?? "Something went wrong."); setState("error"); return; }
      form.reset(); setState("sent");
    } catch { setServerErr("Network error. Check your connection and try again."); setState("error"); }
  }
  const field = "mt-1 w-full border-b-2 border-burgundy/40 bg-transparent px-0 py-2 focus:border-burgundy focus:outline-none";
  const Err = ({ k }: { k: string }) => errors[k] ? <span id={`${k}-err`} role="alert" className="mt-1 block text-sm text-wine">{errors[k]}</span> : null;
  return (
    <form onSubmit={submit} noValidate className="space-y-6" aria-describedby="form-status">
      <label className="block">Name<input name="name" autoComplete="name" required aria-invalid={!!errors.name} aria-describedby="name-err" className={field} /><Err k="name" /></label>
      <label className="block">Email<input name="email" type="email" autoComplete="email" required aria-invalid={!!errors.email} aria-describedby="email-err" className={field} /><Err k="email" /></label>
      <label className="block">Subject (optional)<input name="subject" className={field} /></label>
      <label className="block">Message<textarea name="message" rows={5} required aria-invalid={!!errors.message} aria-describedby="message-err" className={field} /><Err k="message" /></label>
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px]" />
      <button disabled={state === "sending"} className="bg-burgundy px-7 py-3 text-cream transition-colors hover:bg-wine disabled:opacity-60">{state === "sending" ? "Sending…" : "Send message"}</button>
      <p id="form-status" role="status" className="text-sm">
        {state === "sent" && "Message sent. I will reply to the email you gave."}
        {state === "error" && <span className="text-wine">{serverErr}</span>}
      </p>
    </form>
  );
}
