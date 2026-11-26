import { useEffect } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Education from "./components/Education";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Certificate from "./components/certificate";
import SectionDivider from "./components/SectionDivider";

// Register ScrollTrigger plugin once globally
gsap.registerPlugin(ScrollTrigger);

function App() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    // Respect prefers-reduced-motion: if active, bypass smooth scrolling
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      ScrollTrigger.refresh();
      return;
    }

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    // Synchronize Lenis scroll position with ScrollTrigger
    lenis.on("scroll", ScrollTrigger.update);

    // Drive Lenis from GSAP's central ticker to ensure frame-rate synchronization
    const tickerCallback = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tickerCallback);
    gsap.ticker.lagSmoothing(0);

    // Smooth scroll for internal anchor links (e.g. #about, #experience)
    const handleAnchorClick = (e) => {
      const anchor = e.target.closest('a[href^="#"]');
      if (!anchor) return;
      const targetId = anchor.getAttribute("href");
      if (!targetId || targetId === "#") return;
      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        lenis.scrollTo(targetEl, { offset: -40, duration: 1.2 });
      }
    };

    document.addEventListener("click", handleAnchorClick);

    // Initial check for URL hash on load
    if (window.location.hash) {
      setTimeout(() => {
        const el = document.querySelector(window.location.hash);
        if (el) lenis.scrollTo(el, { offset: -40, duration: 1.2 });
      }, 300);
    }

    // Refresh ScrollTrigger once fonts and assets are settled
    window.addEventListener("load", () => ScrollTrigger.refresh());

    return () => {
      document.removeEventListener("click", handleAnchorClick);
      lenis.destroy();
      gsap.ticker.remove(tickerCallback);
    };
  }, []);

  return (
    <div className="antialiased min-h-screen bg-[#020617] text-white selection:bg-blue-500/30 selection:text-cyan-200 relative overflow-x-hidden">
      {/* Top scroll-linked progress beam */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-blue-600 via-cyan-400 to-indigo-500 origin-left z-50 shadow-[0_0_12px_rgba(34,211,238,0.8)]"
      />

      <Navbar />
      <Hero />
      <SectionDivider label="ABOUT ME" />
      <About />
      <SectionDivider label="EDUCATION & ACADEMICS" />
      <Education />
      <SectionDivider label="CAREER & EXPERIENCE" />
      <Experience />
      <SectionDivider label="TECHNICAL EXPERTISE" />
      <Skills />
      <SectionDivider label="FEATURED PROJECTS" />
      <Projects />
      <SectionDivider label="CERTIFICATES & AWARDS" />
      <Certificate />
      <SectionDivider label="GET IN TOUCH" />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;
