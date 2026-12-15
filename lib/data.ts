import { prisma } from "./prisma";
import * as C from "./content";

export type SiteData = {
  profile: typeof C.profile;
  projects: (Omit<(typeof C.projects)[number], "status"> & { status: C.Status })[];
  skills: typeof C.skills; education: typeof C.education;
  experience: typeof C.experience; achievements: typeof C.achievements;
  certificates: Omit<(typeof C.certificates)[number], "filePath">[];
};
const iso = (d: Date | null) => (d ? d.toISOString().slice(0, 10) : "");

/** Reads PostgreSQL via Prisma. Falls back to verified static content if the DB is not configured or empty. */
export async function getSiteData(): Promise<SiteData> {
  const fallback: SiteData = { profile: C.profile, projects: C.projects, skills: C.skills, education: C.education, experience: C.experience, achievements: C.achievements, certificates: C.certificates };
  if (!process.env.DATABASE_URL) return fallback;
  try {
    const [p, projects, skills, education, experience, achievements, certs] = await Promise.all([
      prisma.profile.findUnique({ where: { id: 1 } }),
      prisma.project.findMany({ where: { published: true }, orderBy: { position: "asc" }, include: { media: { orderBy: { position: "asc" } } } }),
      prisma.skill.findMany({ orderBy: [{ category: "asc" }, { position: "asc" }] }),
      prisma.education.findMany({ orderBy: { position: "asc" } }),
      prisma.experience.findMany({ orderBy: { position: "asc" } }),
      prisma.achievement.findMany({ orderBy: { position: "asc" } }),
      prisma.certificate.findMany({ orderBy: { position: "asc" } }),
    ]);
    if (!p || projects.length === 0) return fallback;
    return {
      profile: { ...fallback.profile, ...p, phone: p.phone ?? "", portraitUrl: p.portraitUrl ?? C.profile.portraitUrl, resumeUrl: p.resumeUrl ?? C.profile.resumeUrl },
      projects: projects.map(x => ({ ...x, status: x.status as C.Status, media: x.media.map(m => ({ path: m.path, alt: m.alt, caption: m.caption ?? undefined })) })) as SiteData["projects"],
      skills, education, achievements: achievements.map(a => ({ ...a, date: iso(a.date) })) as SiteData["achievements"],
      experience: experience.map(e => ({ ...e, startDate: iso(e.startDate), endDate: iso(e.endDate) })) as SiteData["experience"],
      certificates: certs.map(({ filePath, ...c }) => c) as SiteData["certificates"],
    };
  } catch (e) {
    console.error("DB read failed, using static content:", e);
    return fallback;
  }
}
export const fmtDate = (s: string, opts: Intl.DateTimeFormatOptions = { day: "numeric", month: "long", year: "numeric" }) => new Intl.DateTimeFormat("en-IN", opts).format(new Date(s));
