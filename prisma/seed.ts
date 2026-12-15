import { PrismaClient } from "@prisma/client";
import { profile, projects, skills, education, experience, achievements, certificates } from "../lib/content";
const db = new PrismaClient();
async function main() {
  await db.profile.upsert({ where: { id: 1 }, update: profile, create: { id: 1, ...profile } });
  for (const { media, ...p } of projects) {
    const row = await db.project.upsert({ where: { slug: p.slug }, update: p, create: p });
    await db.projectMedia.deleteMany({ where: { projectId: row.id } });
    await db.projectMedia.createMany({ data: media.map((m, i) => ({ ...m, projectId: row.id, position: i })) });
  }
  for (const s of skills) await db.skill.upsert({ where: { category_name: { category: s.category, name: s.name } }, update: s, create: s });
  await db.education.deleteMany(); await db.education.createMany({ data: education });
  await db.experience.deleteMany(); await db.experience.createMany({ data: experience.map(e => ({ ...e, startDate: new Date(e.startDate), endDate: new Date(e.endDate) })) });
  await db.achievement.deleteMany(); await db.achievement.createMany({ data: achievements.map(a => ({ ...a, date: new Date(a.date) })) });
  for (const c of certificates) await db.certificate.upsert({ where: { slug: c.slug }, update: c, create: c });
  console.log("Seeded.");
}
main().finally(() => db.$disconnect());
