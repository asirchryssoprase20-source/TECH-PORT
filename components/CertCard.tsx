"use client";
import { useState } from "react";
import { Eye } from "lucide-react";

type C = { slug: string; title: string; issuer: string; category: string; issuedOn: string; details?: string | null; isPublic: boolean };
const label = (c: string) => (c === "COURSE" ? "Course" : c === "AWARD" ? "Award" : "Internship");

/** Shows the certificate itself on the page. Opens the full document inline in a new tab. No download button. */
export default function CertCard({ c }: { c: C }) {
  const [noThumb, setNoThumb] = useState(false);
  const href = `/api/certificates/${c.slug}`;
  return (
    <article>
      {c.isPublic && !noThumb && (
        <a href={href} target="_blank" rel="noopener noreferrer" aria-label={`Open ${c.title} full size`} className="mb-5 block bg-ivory p-2 shadow-lg transition-shadow hover:shadow-xl">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`/images/certs/${c.slug}.webp`} alt={`${c.title}, ${c.issuer}, ${c.issuedOn}`} loading="lazy" onError={() => setNoThumb(true)} className="max-h-[420px] w-full object-contain" />
        </a>
      )}
      <p className="text-sm text-wine">{label(c.category)} · {c.issuedOn}</p>
      <h3 className="mt-1 font-display text-2xl text-burgundy">{c.title}</h3>
      <p className="mt-1">{c.issuer}</p>
      {c.details && <p className="text-sm text-ink/70">{c.details}</p>}
      <div className="mt-3 text-sm">
        {c.isPublic ? <a href={href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 font-medium text-burgundy underline"><Eye size={16} />View full certificate</a> : <span className="text-ink/60">Available on request</span>}
      </div>
    </article>
  );
}
