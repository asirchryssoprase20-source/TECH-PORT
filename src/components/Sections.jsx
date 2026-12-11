import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ChevronDown, Download, Eye, Github, Mail, X } from "lucide-react";
import {
  about, projects, skillGroups, LEVELS, timeline, certificates, categories, site,
} from "../data.js";

const ease = [0.2, 0.7, 0.2, 1];

/* Shared section wrapper with a reveal-on-scroll heading */
function Section({ id, eyebrow, title, children, intro }) {
  return (
    <section id={id} className="section" data-section>
      <motion.header
        className="section-head"
        initial={{ opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.9, ease }}
      >
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
        {intro && <p className="muted">{intro}</p>}
      </motion.header>
      {children}
    </section>
  );
}

/* A reveal wrapper for individual cards */
const Reveal = ({ children, delay = 0, className = "" }) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.2 }}
    transition={{ duration: 0.8, delay, ease }}
  >
    {children}
  </motion.div>
);

/* ---------- ABOUT ---------- */
export function About() {
  return (
    <Section id="about" eyebrow="01 — About" title="An engineer who learns by building.">
      <div className="about-grid">
        <Reveal className="glass card shine-border">
          {about.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
        </Reveal>
        <Reveal className="glass card shine-border" delay={0.12}>
          <h3>Areas of interest</h3>
          <ul className="chip-cloud">
            {about.interests.map((x) => <li key={x}>{x}</li>)}
          </ul>
        </Reveal>
      </div>
    </Section>
  );
}

/* ---------- PROJECTS ---------- */
function ProjectCard({ p, index }) {
  const [open, setOpen] = useState(false);
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rx = useSpring(useTransform(my, [0, 1], [6, -6]), { stiffness: 180, damping: 20 });
  const ry = useSpring(useTransform(mx, [0, 1], [-8, 8]), { stiffness: 180, damping: 20 });

  const statusClass = p.status === "Live" ? "badge-live" : p.status === "Prototype" ? "badge-proto" : "badge-dev";

  return (
    <Reveal delay={index * 0.08}>
      <motion.article
        className="glass project-card shine-border"
        style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
        onMouseMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          mx.set((e.clientX - r.left) / r.width);
          my.set((e.clientY - r.top) / r.height);
        }}
        onMouseLeave={() => { mx.set(0.5); my.set(0.5); }}
      >
        <div className={`project-visual ${p.image ? "has-image" : ""}`}>
          {p.image ? (
            <img src={p.image} alt={`${p.name} hardware setup`} loading="lazy" />
          ) : (
            <span className="mono project-num">{p.id}</span>
          )}
          <span className="scan" aria-hidden="true" />
        </div>

        <div className="project-body">
          <span className={`badge ${statusClass}`}>{p.status}</span>
          <h3>{p.name}</h3>
          <p className="muted small project-full">{p.full}</p>
          <p>{p.summary}</p>
          {p.achievement && <p className="achievement">★ {p.achievement}</p>}

          <ul className="tech">
            {p.tech.map((t) => <li key={t}>{t}</li>)}
          </ul>

          <button className="details-btn" onClick={() => setOpen((v) => !v)} aria-expanded={open}>
            View details <ChevronDown size={16} className={open ? "rot" : ""} />
          </button>
          <AnimatePresence initial={false}>
            {open && (
              <motion.div
                className="details"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.35, ease }}
              >
                <p>{p.details}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.article>
    </Reveal>
  );
}

export function Projects() {
  return (
    <Section id="projects" eyebrow="02 — Projects" title="Engineering work in progress."
      intro="Each status reflects where the project actually stands. Nothing here is marked finished unless it is.">
      <div className="project-grid">
        {projects.map((p, i) => <ProjectCard key={p.id} p={p} index={i} />)}
      </div>
    </Section>
  );
}

/* ---------- SKILLS ---------- */
function SkillBar({ level }) {
  return (
    <motion.span
      className="bar"
      initial={{ width: 0 }}
      whileInView={{ width: `${LEVELS[level].width}%` }}
      viewport={{ once: true }}
      transition={{ duration: 1.2, ease }}
      aria-hidden="true"
    />
  );
}

export function Skills() {
  return (
    <Section id="skills" eyebrow="03 — Skills" title="Tools I use, and how far I have got."
      intro="Self-assessed levels. Learning: still building skill. Basic: comfortable with fundamentals. Working: used in my projects.">
      <div className="skills-grid">
        {skillGroups.map((g, gi) => (
          <Reveal key={g.title} delay={gi * 0.1} className="glass card shine-border">
            <h3>{g.title}</h3>
            <ul className="skill-list">
              {g.items.map((s) => (
                <li key={s.name}>
                  <div className="skill-row">
                    <span>{s.name}</span>
                    <span className={`lvl lvl-${s.level.toLowerCase()}`}>{LEVELS[s.level].label}</span>
                  </div>
                  <div className="track"><SkillBar level={s.level} /></div>
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

/* ---------- EXPERIENCE ---------- */
export function Experience() {
  return (
    <Section id="experience" eyebrow="04 — Experience" title="Education, internship & achievements.">
      <ol className="timeline">
        {timeline.map((t, i) => (
          <motion.li
            key={t.title}
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: i * 0.06, ease }}
          >
            <span className="dot" aria-hidden="true" />
            <div className="glass card shine-border">
              <p className="mono small when">{t.when}</p>
              <h3>{t.title}</h3>
              {t.where && <p className="muted">{t.where}</p>}
              {t.placeholders?.map((ph) => (
                <p key={ph} className="muted">{ph}: <span className="placeholder">[ADD {ph.toUpperCase()}]</span></p>
              ))}
            </div>
          </motion.li>
        ))}
      </ol>
    </Section>
  );
}

/* ---------- CERTIFICATES ---------- */
export function Certificates() {
  const [filter, setFilter] = useState("all");
  const [active, setActive] = useState(null);

  const list = useMemo(
    () => certificates.filter((c) => filter === "all" || c.category === filter),
    [filter]
  );

  // Escape closes the PDF modal; lock background scroll while open
  useEffect(() => {
    if (!active) return undefined;
    const onKey = (e) => e.key === "Escape" && setActive(null);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [active]);

  const labelFor = (key) => categories.find((c) => c.key === key)?.label ?? key;

  return (
    <Section id="certificates" eyebrow="05 — Certificates" title="Credentials & achievements."
      intro="Each card opens the real PDF. Only documents supplied by the owner appear here.">
      <div className="filters" role="group" aria-label="Filter certificates">
        {categories.map((c) => (
          <button
            key={c.key}
            className={`chip ${filter === c.key ? "is-active" : ""}`}
            onClick={() => setFilter(c.key)}
            aria-pressed={filter === c.key}
          >
            {c.label}
          </button>
        ))}
      </div>

      <motion.div layout className="cert-grid">
        <AnimatePresence mode="popLayout">
          {list.map((c) => (
            <motion.article
              key={c.title}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.4, ease }}
              className="glass card cert-card shine-border"
            >
              <div className="thumb">{c.file ? <span className="mono">PDF</span> : <span className="mono">ADD CERTIFICATE</span>}</div>
              <span className="cat">{labelFor(c.category)}</span>
              <h3>{c.title}</h3>
              <p className="muted small">{c.issuer}</p>
              <p className="muted small">{c.date}</p>
              <div className="actions">
                {c.file ? (
                  <>
                    <button className="btn btn-ghost btn-sm" onClick={() => setActive(c)}><Eye size={16} /> Preview</button>
                    <a className="btn btn-primary btn-sm" href={c.file} download><Download size={16} /> Download</a>
                  </>
                ) : (
                  <span className="placeholder">Add PDF to public/assets/certificates/</span>
                )}
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* PDF preview modal */}
      <AnimatePresence>
        {active && (
          <motion.div
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-label={active.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="modal-backdrop" onClick={() => setActive(null)} />
            <motion.div
              className="glass modal-panel"
              initial={{ scale: 0.96, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.96, y: 20 }}
              transition={{ duration: 0.35, ease }}
            >
              <header className="modal-head">
                <h3>{active.title}</h3>
                <button className="icon-btn" onClick={() => setActive(null)} aria-label="Close preview"><X size={20} /></button>
              </header>
              <iframe title={`${active.title} certificate`} src={active.file} />
              <footer className="modal-foot">
                <a className="btn btn-primary btn-sm" href={active.file} download><Download size={16} /> Download PDF</a>
              </footer>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Section>
  );
}

/* ---------- CONTACT ---------- */
export function Contact() {
  return (
    <Section id="contact" eyebrow="06 — Contact" title="Let's build something.">
      <Reveal className="glass contact-card shine-border">
        <p className="muted">Open to internships, R&amp;D roles and engineering collaborations.</p>
        <div className="contact-actions">
          <a className="btn btn-primary" href={`mailto:${site.email}`}><Mail size={18} /> Email me</a>
          <a className="btn btn-ghost" href={site.github} target="_blank" rel="noopener noreferrer"><Github size={18} /> GitHub</a>
        </div>
        <p className="mono small muted">{site.location}</p>
      </Reveal>
    </Section>
  );
}
