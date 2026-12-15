import { z, ZodTypeAny } from "zod";
// One registry drives the admin forms AND the server-side validation.
export type Field = { k: string; label: string; t: "text" | "area" | "list" | "bool" | "num" | "date" | "select" | "file"; opts?: string[]; bucket?: "media" | "certificates"; optional?: boolean };
export type Resource = { model: string; label: string; titleKey: string; fields: Field[] };

const status = ["COMPLETED", "PROTOTYPE", "IN_DEVELOPMENT", "EARLY_CONCEPT"];
export const resources: Record<string, Resource> = {
  projects: { model: "project", label: "Projects", titleKey: "name", fields: [
    { k: "slug", label: "Slug (url)", t: "text" }, { k: "name", label: "Name", t: "text" }, { k: "fullName", label: "Full name", t: "text", optional: true },
    { k: "status", label: "Status", t: "select", opts: status }, { k: "tagline", label: "Tagline", t: "text" }, { k: "summary", label: "Summary", t: "area" },
    { k: "purpose", label: "Purpose", t: "area", optional: true }, { k: "tech", label: "Technologies (one per line)", t: "list" }, { k: "features", label: "Features (one per line)", t: "list" },
    { k: "process", label: "Development process", t: "area", optional: true }, { k: "future", label: "Future possibilities", t: "area", optional: true },
    { k: "pending", label: "Still to confirm (one per line, shown as placeholders)", t: "list" }, { k: "achievement", label: "Achievement", t: "text", optional: true },
    { k: "position", label: "Order", t: "num" }, { k: "published", label: "Published", t: "bool" } ] },
  media: { model: "projectMedia", label: "Project images", titleKey: "alt", fields: [
    { k: "projectId", label: "Project ID (see Projects list)", t: "num" }, { k: "path", label: "Image", t: "file", bucket: "media" }, { k: "alt", label: "Alt text", t: "text" },
    { k: "caption", label: "Caption", t: "text", optional: true }, { k: "position", label: "Order", t: "num" } ] },
  skills: { model: "skill", label: "Skills", titleKey: "name", fields: [
    { k: "category", label: "Category", t: "text" }, { k: "name", label: "Skill", t: "text" },
    { k: "level", label: "Level", t: "select", opts: ["Learning", "Basic familiarity", "Fundamentals", "Working knowledge", "Comfortable"] }, { k: "position", label: "Order", t: "num" } ] },
  education: { model: "education", label: "Education", titleKey: "title", fields: [
    { k: "title", label: "Title", t: "text" }, { k: "institution", label: "Institution", t: "text" }, { k: "period", label: "Period", t: "text" },
    { k: "details", label: "Details", t: "area", optional: true }, { k: "position", label: "Order", t: "num" } ] },
  experience: { model: "experience", label: "Experience", titleKey: "role", fields: [
    { k: "role", label: "Role", t: "text" }, { k: "organization", label: "Organization", t: "text" }, { k: "location", label: "Location", t: "text", optional: true },
    { k: "startDate", label: "Start date", t: "date" }, { k: "endDate", label: "End date", t: "date", optional: true }, { k: "summary", label: "Summary", t: "area" },
    { k: "highlights", label: "Highlights (one per line)", t: "list" }, { k: "certificateSlug", label: "Certificate slug", t: "text", optional: true }, { k: "position", label: "Order", t: "num" } ] },
  achievements: { model: "achievement", label: "Achievements", titleKey: "title", fields: [
    { k: "title", label: "Title", t: "text" }, { k: "event", label: "Event", t: "text" }, { k: "organization", label: "Organization", t: "text" },
    { k: "date", label: "Date", t: "date" }, { k: "placement", label: "Placement", t: "text" }, { k: "projectSlug", label: "Project slug", t: "text", optional: true },
    { k: "description", label: "Description", t: "area", optional: true }, { k: "certificateSlug", label: "Certificate slug", t: "text", optional: true }, { k: "position", label: "Order", t: "num" } ] },
  certificates: { model: "certificate", label: "Certificates", titleKey: "title", fields: [
    { k: "slug", label: "Slug", t: "text" }, { k: "title", label: "Title (as printed)", t: "text" }, { k: "issuer", label: "Issuer", t: "text" },
    { k: "category", label: "Category", t: "select", opts: ["INTERNSHIP", "COURSE", "AWARD"] }, { k: "issuedOn", label: "Date (as printed)", t: "text" },
    { k: "details", label: "Details printed on document", t: "text", optional: true }, { k: "filePath", label: "PDF (private bucket)", t: "file", bucket: "certificates", optional: true },
    { k: "isPublic", label: "Public (viewable by visitors)", t: "bool" }, { k: "position", label: "Order", t: "num" } ] },
  profile: { model: "profile", label: "Profile", titleKey: "fullName", fields: [
    { k: "fullName", label: "Full name", t: "text" }, { k: "headline", label: "Headline", t: "text" }, { k: "tagline", label: "Tagline", t: "text" }, { k: "altTagline", label: "Alternate tagline", t: "text" },
    { k: "intro", label: "Intro", t: "area" }, { k: "story", label: "Story (blank line between paragraphs)", t: "area" }, { k: "direction", label: "Career direction", t: "text" },
    { k: "location", label: "Location", t: "text" }, { k: "email", label: "Email", t: "text" }, { k: "phone", label: "Phone", t: "text", optional: true }, { k: "showPhone", label: "Show phone publicly", t: "bool" },
    { k: "github", label: "GitHub URL", t: "text" }, { k: "linkedin", label: "LinkedIn URL", t: "text" }, { k: "portraitUrl", label: "Portrait", t: "file", bucket: "media", optional: true }, { k: "resumeUrl", label: "Resume PDF path or URL", t: "text", optional: true } ] },
  messages: { model: "contactMessage", label: "Messages", titleKey: "name", fields: [
    { k: "read", label: "Read", t: "bool" } ] },
};

export function schemaFor(r: Resource) {
  const shape: Record<string, ZodTypeAny> = {};
  for (const f of r.fields) {
    let s: ZodTypeAny =
      f.t === "num" ? z.coerce.number().int().min(0).max(100000)
      : f.t === "bool" ? z.boolean()
      : f.t === "list" ? z.array(z.string().trim().min(1).max(500)).max(40)
      : f.t === "date" ? z.string().refine(v => !isNaN(Date.parse(v)), "Invalid date").transform(v => new Date(v))
      : f.t === "select" ? z.enum(f.opts as [string, ...string[]])
      : z.string().trim().max(f.t === "area" ? 5000 : 500);
    if (f.optional) s = s.nullable().optional().transform((v: unknown) => (v === "" || v === undefined ? null : v));
    else if (f.t === "text" || f.t === "area") s = (s as z.ZodString).min(1, `${f.label} is required`);
    shape[f.k] = s;
  }
  return z.object(shape).strict();
}
