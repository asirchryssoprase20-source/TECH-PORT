import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowDownRight, Mail } from "lucide-react";
import { site, marquee } from "../data.js";

const ease = [0.2, 0.7, 0.2, 1];

// Card that gently tilts toward the cursor
function useTilt() {
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);
  const sx = useSpring(x, { stiffness: 150, damping: 18 });
  const sy = useSpring(y, { stiffness: 150, damping: 18 });
  const rotateX = useTransform(sy, [0, 1], [7, -7]);
  const rotateY = useTransform(sx, [0, 1], [-9, 9]);
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - r.left) / r.width);
    y.set((e.clientY - r.top) / r.height);
  };
  const onLeave = () => { x.set(0.5); y.set(0.5); };
  return { rotateX, rotateY, onMove, onLeave };
}

export default function Hero() {
  const tilt = useTilt();

  return (
    <section id="hero" className="hero section" data-section>
      <div className="hero-grid">
        <div className="hero-copy">
          <motion.p className="eyebrow" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease }}>
            {site.title}
          </motion.p>

          <motion.h1
            className="display shine-text"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.15, ease }}
          >
            Asir MJ<br />Chryssoprase
          </motion.h1>

          <motion.p className="specialisation" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.5 }}>
            {site.specialisation.map((s, i) => (
              <span key={s}>{i > 0 && <span className="sep">|</span>}{s}</span>
            ))}
          </motion.p>

          <motion.p className="lead" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.6, ease }}>
            Aspiring embedded systems engineer at Ramco Institute of Technology, Rajapalayam. I build hardware and software prototypes, and learn by testing ideas on real circuits.
          </motion.p>

          <motion.p className="tagline" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 0.8 }}>
            &ldquo;{site.tagline}&rdquo;
          </motion.p>

          <motion.div className="cta-row" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.95, ease }}>
            <a className="btn btn-primary" href="#projects">
              Explore Projects <ArrowDownRight size={18} />
            </a>
            <a className="btn btn-ghost" href="#contact">
              <Mail size={18} /> Contact Me
            </a>
          </motion.div>
        </div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, delay: 0.3, ease }}
          style={{ perspective: 1000 }}
          onMouseMove={tilt.onMove}
          onMouseLeave={tilt.onLeave}
        >
          <motion.div className="identity-card glass shine-border" style={{ rotateX: tilt.rotateX, rotateY: tilt.rotateY }}>
            <div className="identity-photo">
              <img src="assets/images/profile.jpg" alt="Portrait of Asir MJ Chryssoprase" width="600" height="600" />
              <span className="photo-scan" aria-hidden="true" />
            </div>
            <p className="mono small identity-tag">IDENTITY // ASIR-MJC</p>
            <p className="identity-name">Asir MJ Chryssoprase</p>
            <p className="small muted">{site.location}</p>
            <div className="chips">
              <span>Embedded</span><span>Robotics</span><span>Drones</span><span>Li-Fi</span>
            </div>
          </motion.div>
        </motion.div>
      </div>

      <div className="marquee" aria-hidden="true">
        <div className="marquee-track">
          {[...marquee, ...marquee].map((m, i) => (
            <span key={i}>{m}<em>◆</em></span>
          ))}
        </div>
      </div>

      <a className="scroll-cue mono small" href="#about">scroll</a>
    </section>
  );
}
