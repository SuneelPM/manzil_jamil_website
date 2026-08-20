import { useCallback, useEffect, useState } from "react";
import Preloader from "./components/Preloader";
import Cursor from "./components/Cursor";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import About from "./components/About";
import Services from "./components/Services";
import Projects from "./components/Projects";
import Process from "./components/Process";
import Testimonials from "./components/Testimonials";
import InstaGrid from "./components/InstaGrid";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ScrollProgress from "./components/ScrollProgress";
import { MARQUEE_A, MARQUEE_B } from "./data";
import { ScrollTrigger } from "./lib/motion";
import { initSmoothScroll, setScrollLocked } from "./lib/smoothScroll";

export default function App() {
  const [ready, setReady] = useState(false);

  const handleDone = useCallback(() => setReady(true), []);

  // Smooth scroll owns the scroll position for the whole session, so it is
  // created once here rather than per-section.
  useEffect(() => initSmoothScroll(), []);

  // lock scroll behind the preloader
  useEffect(() => {
    if (!ready) {
      document.body.style.overflow = "hidden";
      setScrollLocked(true);
      return;
    }
    document.body.style.overflow = "";
    setScrollLocked(false);
    const t = window.setTimeout(() => ScrollTrigger.refresh(), 120);
    return () => window.clearTimeout(t);
  }, [ready]);

  // refresh measurements once assets settle
  useEffect(() => {
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad);
    return () => window.removeEventListener("load", onLoad);
  }, []);

  return (
    <div className="min-h-screen bg-ink text-sand">
      <div className="noise-overlay" aria-hidden="true" />
      <ScrollProgress />
      <Cursor />
      {!ready && <Preloader onDone={handleDone} />}
      <Nav />
      <main>
        <Hero active={ready} />
        <Marquee items={MARQUEE_A} tone="brass" speed={30} tilt />
        <About />
        <Services />
        <Projects />
        <Marquee items={MARQUEE_B} tone="dark" speed={34} large />
        <Process />
        <Testimonials />
        <InstaGrid />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
