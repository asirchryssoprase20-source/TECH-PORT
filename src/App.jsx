import { useEffect, useState } from "react";
import Background from "./components/Background.jsx";
import Nav from "./components/Nav.jsx";
import Hero from "./components/Hero.jsx";
import {
  About, Projects, Skills, Experience, Certificates, Contact,
} from "./components/Sections.jsx";
import { site } from "./data.js";

export default function App() {
  // Thin progress bar at the top of the page
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? window.scrollY / max : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <Background />
      <div className="progress" style={{ transform: `scaleX(${progress})` }} aria-hidden="true" />
      <a className="skip-link" href="#hero">Skip to content</a>
      <Nav />
      <main>
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Experience />
        <Certificates />
        <Contact />
      </main>
      <footer className="footer">
        <p className="mono small">&copy; {new Date().getFullYear()} {site.name} · {site.shortName}</p>
        <p className="small muted">An engineering mind deserves an engineering universe.</p>
      </footer>
    </>
  );
}
