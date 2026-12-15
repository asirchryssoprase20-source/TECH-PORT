"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";

const links = [["About", "about"], ["Skills", "skills"], ["Projects", "projects"], ["Experience", "experience"], ["Achievements", "achievements"], ["Certifications", "certifications"], ["Journey", "journey"], ["Resume", "resume"], ["Contact", "contact"]];

export default function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="on-dark fixed inset-x-0 top-0 z-50 bg-burgundy/95 text-cream backdrop-blur">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-5 md:px-10">
        <a href="/#home" className="font-display text-sm font-semibold tracking-tight">Asir MJ Chryssoprase</a>
        <nav aria-label="Primary" className="hidden gap-6 text-sm lg:flex">
          {links.map(([l, id]) => <a key={id} href={`/#${id}`} className="py-1 opacity-85 transition-opacity hover:opacity-100">{l}</a>)}
        </nav>
        <button className="lg:hidden" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen(o => !o)}>{open ? <X /> : <Menu />}</button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav id="mobile-nav" aria-label="Mobile" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden border-t border-cream/20 lg:hidden">
            <ul className="space-y-1 px-5 py-4">
              {links.map(([l, id]) => <li key={id}><a href={`/#${id}`} onClick={() => setOpen(false)} className="block py-2 font-display text-lg">{l}</a></li>)}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
