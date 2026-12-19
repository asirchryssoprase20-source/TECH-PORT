import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import { getSiteData } from "@/lib/data";
import { statusLabel } from "@/lib/content";
import { Photo } from "@/components/ProjectMedia";
import Nav from "@/components/Nav";
import BackToTop from "@/components/BackToTop";
import EnigmaCaseStudy from "@/components/EnigmaCaseStudy";
import SmokeCaseStudy from "@/components/SmokeCaseStudy";

export const revalidate = 60;
export async function generateStaticParams() { return (await getSiteData()).projects.map(p => ({ slug: p.slug })); }
export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const p = (await getSiteData()).projects.find(x => x.slug === params.slug);
  return p ? { title: p.name, description: p.summary, alternates: { canonical: `/projects/${p.slug}` } } : {};
}

const Block = ({ title, children }: { title: string; children: React.ReactNode }) => <section className="grid gap-4 border-t border-rose py-10 lg:grid-cols-12"><h2 className="font-display text-2xl text-burgundy lg:col-span-3">{title}</h2><div className="space-y-3 text-lg leading-8 lg:col-span-8">{children}</div></section>;
const Pending = ({ label }: { label: string }) => <p className="border-l-4 border-wine bg-rose/30 px-4 py-3 text-base"><strong>To be confirmed:</strong> {label}. This will be added once I have verified it.</p>;

export default async function ProjectPage({ params }: { params: { slug: string } }) {
  const d = await getSiteData(); const i = d.projects.findIndex(x => x.slug === params.slug);
  if (i < 0) notFound();
  const p = d.projects[i]; const next = d.projects[(i + 1) % d.projects.length];
  if (p.slug === "enigma") return <><Nav /><BackToTop /><EnigmaCaseStudy project={p} next={next} /></>;
  if (p.slug === "smoke") return <><Nav /><BackToTop /><SmokeCaseStudy project={p} next={next} /></>;
  const has = (label: string) => p.pending.some(x => x.toLowerCase().startsWith(label.toLowerCase()));
  return (
    <>
      <Nav /><BackToTop />
      <main id="main" className="pt-14">
        <header className="on-dark bg-burgundy pb-16 pt-14 text-cream">
          <div className="mx-auto max-w-7xl px-5 md:px-10">
            <Link href="/#projects" className="inline-flex items-center gap-2 text-sm underline"><ArrowLeft size={16} />All projects</Link>
            <p className="mt-10 font-serif text-2xl italic">{statusLabel[p.status]}</p>
            <h1 className="font-display text-[clamp(3.2rem,12vw,9rem)] font-semibold leading-[0.95] tracking-tighter">{p.name}</h1>
            {p.fullName && <p className="mt-2 text-xl text-cream/85">{p.fullName}</p>}
            <p className="mt-6 max-w-2xl text-xl">{p.summary}</p>
            {p.achievement && <p className="mt-6 inline-block bg-cream px-4 py-2 text-burgundy">{p.achievement}</p>}
          </div>
        </header>
        {p.media[0] && <div className="bg-burgundy"><div className="mx-auto max-w-7xl px-5 md:px-10"><Photo path={p.media[0].path} alt={p.media[0].alt} priority sizes="100vw" className="w-full object-cover shadow-2xl" />{p.media[0].caption && <p className="py-3 text-sm text-cream/75">{p.media[0].caption}</p>}</div></div>}
        <div className="mx-auto max-w-7xl bg-ivory px-5 pb-16 md:px-10">
          <Block title="Purpose">{p.purpose ? <p>{p.purpose}</p> : <Pending label="Purpose" />}</Block>
          <Block title="Technologies">{p.tech.length ? <ul className="flex flex-wrap gap-2">{p.tech.map(t => <li key={t} className="bg-cream px-3 py-1">{t}</li>)}</ul> : <Pending label="Technologies used" />}</Block>
          <Block title="Features">{p.features.length ? <ul className="list-disc space-y-2 pl-5">{p.features.map(f => <li key={f}>{f}</li>)}</ul> : <Pending label="Features" />}</Block>
          <Block title="Development">{p.process ? <p>{p.process}</p> : <Pending label="Development process" />}</Block>
          {p.media.length > 1 && <section className="border-t border-rose py-10"><h2 className="font-display text-2xl text-burgundy">Photographs</h2>
            <div className="mt-6 grid items-start gap-8 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">{p.media.slice(1).map(m => <figure key={m.path}><Photo path={m.path} alt={m.alt} sizes="(min-width:640px) 50vw, 100vw" w={900} h={1600} className="w-full object-contain" />{m.caption && <figcaption className="mt-2 text-sm">{m.caption}</figcaption>}</figure>)}</div></section>}
          {p.media.length === 0 && <Block title="Screenshots and photos"><Pending label="Images" /></Block>}
          <Block title="Future possibilities">{p.future ? <p>{p.future}</p> : <Pending label="Future possibilities" />}</Block>
          {p.pending.length > 0 && <aside className="border-t border-rose py-6 text-sm text-ink/70">Open items for this project: {p.pending.join("; ")}.</aside>}
          <Link href={`/projects/${next.slug}`} className="mt-4 inline-block border-b-2 border-burgundy pb-1 font-medium text-burgundy hover:text-wine">Next project: {next.name}</Link>
        </div>
      </main>
    </>
  );
}
