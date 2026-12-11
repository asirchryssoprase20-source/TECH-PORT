import { useEffect, useRef } from "react";

/* Aurora + particle network + cursor spotlight.
   Particle count drops on small screens, pauses when the tab is hidden,
   and is removed entirely for users who prefer reduced motion. */
export default function Background() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const canvas = canvasRef.current;
    if (!canvas || reduce) return undefined;
    const ctx = canvas.getContext("2d");
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const small = window.innerWidth < 720;
    const COUNT = small ? 34 : 72;
    const LINK = small ? 110 : 150;
    let w = 0, h = 0, raf = 0, running = true, particles = [];
    const mouse = { x: -9999, y: -9999 };

    const size = () => {
      w = window.innerWidth; h = window.innerHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    const seed = () => {
      particles = Array.from({ length: COUNT }, () => {
        const depth = Math.random();
        return {
          x: Math.random() * w, y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.18 * (0.4 + depth),
          vy: (Math.random() - 0.5) * 0.18 * (0.4 + depth),
          r: 0.6 + depth * 1.5, depth,
        };
      });
    };
    const frame = () => {
      ctx.clearRect(0, 0, w, h);
      for (const p of particles) {
        p.x += p.vx; p.y += p.vy;
        const dx = p.x - mouse.x, dy = p.y - mouse.y;
        const d = Math.hypot(dx, dy);
        if (d < 160) { p.x += (dx / (d || 1)) * 0.6; p.y += (dy / (d || 1)) * 0.6; }
        if (p.x < -20) p.x = w + 20; if (p.x > w + 20) p.x = -20;
        if (p.y < -20) p.y = h + 20; if (p.y > h + 20) p.y = -20;
      }
      ctx.lineWidth = 0.6;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const a = particles[i], b = particles[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < LINK) {
            ctx.strokeStyle = `rgba(199,180,229,${((1 - dist / LINK) * 0.16).toFixed(3)})`;
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
          }
        }
      }
      for (const p of particles) {
        ctx.fillStyle = `rgba(142,219,216,${(0.25 + p.depth * 0.5).toFixed(3)})`;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
      }
      if (running) raf = requestAnimationFrame(frame);
    };
    const onVis = () => {
      if (document.hidden) { running = false; cancelAnimationFrame(raf); }
      else if (!running) { running = true; raf = requestAnimationFrame(frame); }
    };
    const onMove = (e) => {
      mouse.x = e.clientX; mouse.y = e.clientY;
      document.documentElement.style.setProperty("--sx", `${e.clientX}px`);
      document.documentElement.style.setProperty("--sy", `${e.clientY}px`);
    };
    const onLeave = () => { mouse.x = -9999; mouse.y = -9999; };
    let t;
    const onResize = () => { clearTimeout(t); t = setTimeout(() => { size(); seed(); }, 150); };

    size(); seed(); raf = requestAnimationFrame(frame);
    document.addEventListener("visibilitychange", onVis);
    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseleave", onLeave);
    window.addEventListener("resize", onResize);
    return () => {
      running = false; cancelAnimationFrame(raf); clearTimeout(t);
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <>
      <div className="aurora" aria-hidden="true" />
      <canvas ref={canvasRef} className="particles" aria-hidden="true" />
      <div className="grid-overlay" aria-hidden="true" />
      <div className="spotlight" aria-hidden="true" />
    </>
  );
}
