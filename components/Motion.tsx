"use client";
import { useEffect } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";

/** Lenis smooth scroll + one orchestrated hero entrance. Both are skipped for reduced-motion users. */
export default function Motion() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ lerp: 0.1 });
    let raf = 0; const loop = (t: number) => { lenis.raf(t); raf = requestAnimationFrame(loop); }; raf = requestAnimationFrame(loop);
    const ctx = gsap.context(() => {
      gsap.timeline({ defaults: { ease: "power4.out" } })
        .from("[data-line]", { yPercent: 110, duration: 1.1, stagger: 0.12 })
        .from("[data-portrait]", { clipPath: "inset(100% 0 0 0)", duration: 1.2 }, 0.2)
        .from("[data-hero-fade]", { opacity: 0, y: 16, duration: 0.8, stagger: 0.1 }, 0.8);
    });
    return () => { cancelAnimationFrame(raf); lenis.destroy(); ctx.revert(); };
  }, []);
  return null;
}
