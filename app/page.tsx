import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Download, Eye, Github, Linkedin, Mail } from "lucide-react";
import { getSiteData, fmtDate } from "@/lib/data";
import { interests, statusLabel } from "@/lib/content";
import { Photo } from "@/components/ProjectMedia";
import Nav from "@/components/Nav";
import Motion from "@/components/Motion";
import ContactForm from "@/components/ContactForm";
import CertCard from "@/components/CertCard";
import BackToTop from "@/components/BackToTop";

export const revalidate = 60;

const H2 = ({ children, dark }: { children: React.ReactNode; dark?: boolean }) => <h2 className={`font-display text-4xl font-semibold leading-[1.05] tracking-tight md:text-6xl ${dark ? "text-cream" : "text-burgundy"}`}>{children}</h2>;
const Wrap = ({ children }: { children: React.ReactNode }) => <div className="mx-auto max-w-7xl px-5 md:px-10">{children}</div>;

export default async function Home() {
  const d = await getSiteData(); const p = d.profile;
  const certs = d.certificates;
  const skillGroups = Object.entries(d.skills.reduce<Record<string, typeof d.skills>>((a, s) => ((a[s.category] ??= []).push(s), a), {}));
  const jsonLd = { "@context": "https://schema.org", "@type": "Person", name: p.fullName, jobTitle: "Electrical and Electronics Engineering student", alumniOf: "Ramco Institute of Technology", address: { "@type": "PostalAddress", addressLocality: "Rajapalayam", addressRegion: "Tamil Nadu", addressCountry: "IN" }, sameAs: [p.github, p.linkedin] };

  return (
    <>
      <Nav /><Motion /><BackToTop />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <main id="main">
        {/* HOME */}
        <section id="home" className="on-dark relative overflow-hidden bg-burgundy pt-14 text-cream">
          <Wrap>
            <div className="grid min-h-[92vh] items-center gap-8 pb-12 pt-10 min-[900px]:grid-cols-12">
              <div className="min-[900px]:col-span-9 min-[900px]:pb-8">
                <h1 className="font-display font-semibold leading-[0.9] tracking-tighter" aria-label={p.fullName}>
                  <span className="mask-line text-[clamp(3.4rem,calc(20vw_-_8px),11.5rem)] min-[900px]:text-[clamp(3.4rem,calc(15.3vw_-_12px),11.5rem)]"><span data-line className="block">Asir MJ</span></span>
                  <span className="mask-line text-[clamp(2.4rem,calc(13.4vw_-_5px),7.8rem)] min-[900px]:text-[clamp(2.9rem,calc(10.2vw_-_8px),7.8rem)]"><span data-line className="block">Chryssoprase</span></span>
                </h1>
                <p data-hero-fade className="mt-8 max-w-xl font-serif text-3xl italic leading-tight md:text-4xl">{p.headline}</p>
                <p data-hero-fade className="mt-5 max-w-lg leading-relaxed text-cream/85">{p.intro}</p>
                <div data-hero-fade className="mt-8 flex flex-wrap gap-3">
                  <a href="#projects" className="bg-cream px-6 py-3 font-medium text-burgundy transition-colors hover:bg-ivory">Explore projects</a>
                  <a href="#about" className="border border-cream/60 px-6 py-3 transition-colors hover:bg-cream hover:text-burgundy">About me</a>
                </div>
              </div>
              <div data-portrait className="relative min-[900px]:col-span-3 min-[900px]:-mr-10 min-[900px]:self-center">
                {p.portraitUrl && <Image src={p.portraitUrl} alt="Portrait of Asir MJ Chryssoprase" width={900} height={900} priority sizes="(min-width:900px) 25vw, 80vw" className="aspect-[4/5] w-full max-w-md object-cover object-top shadow-2xl min-[900px]:ml-auto" />}
              </div>
            </div>
          </Wrap>
        </section>

        {/* ABOUT */}
        <section id="about" className="bg-cream pb-24 pt-28 lg:pt-36">
          <Wrap>
            <div className="grid gap-12 lg:grid-cols-12">
              <div className="lg:col-span-5"><H2>Curious about everything, focused on building something.</H2></div>
              <div className="space-y-6 text-lg leading-8 lg:col-span-6 lg:col-start-7">
                {p.story.split(/\n\s*\n/).map((t, i) => <p key={i} className={i === 0 ? "font-serif text-2xl leading-9" : ""}>{t}</p>)}
              </div>
            </div>
          </Wrap>
        </section>

        {/* INTERESTS + CAREER DIRECTION */}
        <section id="interests" className="on-dark bg-burgundy py-24 text-cream">
          <Wrap>
            <div className="grid gap-12 lg:grid-cols-12">
              <div className="lg:col-span-5"><H2 dark>Where I am heading</H2><p className="mt-6 font-serif text-2xl italic">{p.direction}</p>
                <p className="mt-4 max-w-md text-cream/80">I want to build practical engineering skills and eventually work on products that matter: microcontrollers, sensors, hardware-software integration and intelligent devices.</p></div>
              <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:col-span-7">
                {interests.map(i => <div key={i.title} className="border-t border-cream/30 pt-4"><dt className="font-display text-xl">{i.title}</dt><dd className="mt-2 text-cream/80">{i.body}</dd></div>)}
              </dl>
            </div>
          </Wrap>
        </section>

        {/* SKILLS */}
        <section id="skills" className="bg-ivory py-24">
          <Wrap>
            <H2>Skills, with honest levels</H2>
            <p className="mt-5 max-w-xl">Levels describe where I actually am. “Learning” means I am still working it out.</p>
            <div className="mt-14 grid gap-x-12 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
              {skillGroups.map(([cat, list]) => (
                <div key={cat}><h3 className="font-display text-2xl text-wine">{cat}</h3>
                  <ul className="mt-4 divide-y divide-rose">{list.map(s => <li key={s.name} className="flex items-baseline justify-between gap-4 py-2.5"><span>{s.name}</span><span className="text-sm text-ink/70">{s.level}</span></li>)}</ul></div>
              ))}
            </div>
          </Wrap>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="bg-cream py-24">
          <Wrap>
            <H2>Projects</H2>
            <p className="mt-5 max-w-xl">Each one is labelled with where it really stands: completed, prototype, in development, or only a concept.</p>
            <ul className="mt-16 space-y-20">
              {d.projects.map((pr) => {
                const cover = pr.media[0];
                return (
                  <li key={pr.slug} className="grid items-center gap-8 lg:grid-cols-12">
                    <div className={`${cover ? "lg:col-span-5" : "lg:col-span-12"} `}>
                      <p className="text-sm text-wine">{statusLabel[pr.status]}{pr.achievement ? ` · ${pr.achievement.split(",")[0]}` : ""}</p>
                      <h3 className="mt-2 font-display text-5xl font-semibold tracking-tight text-burgundy md:text-7xl"><Link href={`/projects/${pr.slug}`} className="hover:text-wine">{pr.name}</Link></h3>
                      {pr.fullName && <p className="mt-2 font-serif text-xl italic">{pr.fullName}</p>}
                      <p className="mt-4 max-w-md">{pr.tagline}</p>
                      <Link href={`/projects/${pr.slug}`} className="mt-6 inline-flex items-center gap-2 border-b-2 border-burgundy pb-1 font-medium text-burgundy hover:text-wine">View project <ArrowUpRight size={18} /></Link>
                    </div>
                    {cover && <Link href={`/projects/${pr.slug}`} className="block lg:col-span-7" aria-label={`Open ${pr.name}`}><Photo path={cover.path} alt={cover.alt} className="w-full object-cover shadow-xl" /></Link>}
                  </li>
                );
              })}
            </ul>
          </Wrap>
        </section>

        {/* EXPERIENCE */}
        <section id="experience" className="on-dark bg-burgundy py-24 text-cream">
          <Wrap>
            <H2 dark>Experience</H2>
            {d.experience.map(e => (
              <article key={e.role + e.organization} className="mt-14 grid gap-8 lg:grid-cols-12">
                <div className="lg:col-span-5"><p className="font-serif text-2xl italic">{fmtDate(e.startDate, { day: "numeric", month: "long" })} to {fmtDate(e.endDate, { day: "numeric", month: "long", year: "numeric" })}</p>
                  <h3 className="mt-3 font-display text-3xl">{e.organization}</h3><p className="mt-1 text-cream/80">{e.role}{e.location ? `, ${e.location}` : ""}</p></div>
                <div className="lg:col-span-6 lg:col-start-7"><p className="text-lg leading-8">{e.summary}</p>
                  <p className="mt-6 text-sm text-cream/70">Areas of training and exposure, as listed on the certificate:</p>
                  <ul className="mt-3 list-disc space-y-1.5 pl-5">{e.highlights.map(h => <li key={h}>{h}</li>)}</ul>
                  {e.certificateSlug && d.certificates.find(c => c.slug === e.certificateSlug)?.isPublic && <a href={`/api/certificates/${e.certificateSlug}`} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 underline">View internship certificate <ArrowUpRight size={16} /></a>}</div>
              </article>
            ))}
          </Wrap>
        </section>

        {/* ACHIEVEMENTS */}
        <section id="achievements" className="bg-ivory py-24">
          <Wrap>
            <H2>Achievements</H2>
            <ul className="mt-14 divide-y divide-rose border-y border-rose">
              {d.achievements.map(a => (
                <li key={a.title + a.event} className="grid gap-3 py-8 lg:grid-cols-12 lg:items-baseline">
                  <p className="font-display text-4xl font-semibold text-burgundy lg:col-span-3">{a.title}</p>
                  <div className="lg:col-span-6"><p className="text-xl">{a.event}</p><p className="text-ink/70">{a.organization} · {fmtDate(a.date)}</p>
                    {a.description && <p className="mt-2">{a.description} {a.projectSlug && <Link href={`/projects/${a.projectSlug}`} className="underline">See the project</Link>}</p>}</div>
                </li>
              ))}
            </ul>
          </Wrap>
        </section>

        {/* CERTIFICATIONS */}
        <section id="certifications" className="bg-cream py-24">
          <Wrap>
            <H2>Certifications</H2>
            <p className="mt-5 max-w-xl">Titles and dates are copied from the documents. Some certificates are not published online.</p>
            <ul className="mt-12 grid gap-x-12 gap-y-14 md:grid-cols-2">
              {certs.map(c => <li key={c.slug}><CertCard c={c} /></li>)}
            </ul>
          </Wrap>
        </section>

        {/* JOURNEY */}
        <section id="journey" className="on-dark bg-burgundy py-24 text-cream">
          <Wrap>
            <H2 dark>Education and journey</H2>
            <ol className="mt-14 space-y-10 border-l border-cream/40 pl-8">
              {[...d.education].reverse().map(e => <li key={e.title}><h3 className="font-display text-2xl">{e.title}</h3><p>{e.institution}</p>{e.period && <p className="text-cream/75">{e.period}</p>}{e.details && <p className="mt-2">{e.details}</p>}</li>)}
            </ol>
          </Wrap>
        </section>

        {/* RESUME */}
        <section id="resume" className="bg-ivory py-20">
          <Wrap>
            <div className="flex flex-wrap items-center justify-between gap-6">
              <H2>Resume</H2>
              {p.resumeUrl && <div className="flex flex-wrap gap-3">
                <a href={p.resumeUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 border border-burgundy px-6 py-3 text-burgundy hover:bg-burgundy hover:text-cream"><Eye size={18} />View resume</a>
                <a href={p.resumeUrl} download className="inline-flex items-center gap-2 bg-burgundy px-6 py-3 text-cream hover:bg-wine"><Download size={18} />Download resume</a></div>}
            </div>
          </Wrap>
        </section>

        {/* CONTACT */}
        <section id="contact" className="bg-cream py-24">
          <Wrap>
            <div className="grid gap-14 lg:grid-cols-12">
              <div className="lg:col-span-5"><H2>Let’s talk</H2>
                <p className="mt-5 max-w-sm">Internships, projects, or a conversation about embedded systems. Use the form or write directly.</p>
                <ul className="mt-8 space-y-3">
                  <li><a href={`mailto:${p.email}`} className="inline-flex items-center gap-2 underline"><Mail size={18} />{p.email}</a></li>
                  {p.showPhone && p.phone && <li><a href={`tel:${p.phone.replace(/\s/g, "")}`} className="underline">{p.phone}</a></li>}
                  <li><a href={p.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 underline"><Linkedin size={18} />LinkedIn</a></li>
                  <li><a href={p.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 underline"><Github size={18} />GitHub</a></li>
                </ul></div>
              <div className="lg:col-span-6 lg:col-start-7"><ContactForm /></div>
            </div>
          </Wrap>
        </section>
      </main>
      <footer className="on-dark bg-burgundy py-8 text-sm text-cream/80"><Wrap><p>© {new Date().getFullYear()} {p.fullName}. {p.location}.</p></Wrap></footer>
    </>
  );
}
